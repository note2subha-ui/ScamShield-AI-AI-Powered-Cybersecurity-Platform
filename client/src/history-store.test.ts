import { beforeEach, describe, expect, it } from "vitest";
import {
  clearHistoryRecords,
  deleteHistoryRecord,
  getHistoryRecords,
  saveHistoryRecord,
} from "./history-store";

beforeEach(() => {
  window.localStorage.clear();
});

describe("local analysis history", () => {
  it("stores only capped metadata and supports deleting records", () => {
    const records = Array.from({ length: 101 }, (_, index) =>
      index % 2 === 0
        ? saveHistoryRecord("message", "medium", ["urgency"])
        : saveHistoryRecord("url", "medium", ["insecure_http"]),
    );

    expect(getHistoryRecords()).toHaveLength(100);
    expect(getHistoryRecords()[0]?.findings).toEqual(["urgency"]);
    expect(
      window.localStorage.getItem("scamshield-analysis-history-v1"),
    ).not.toContain("submitted content");

    const newestId = records[100]?.id;
    if (!newestId) throw new Error("Expected a saved history record.");
    deleteHistoryRecord(newestId);
    expect(getHistoryRecords()).toHaveLength(99);
  });

  it("surfaces malformed stored JSON and clears local records", () => {
    window.localStorage.setItem("scamshield-analysis-history-v1", "not-json");

    expect(() => getHistoryRecords()).toThrow();
    clearHistoryRecords();
    expect(getHistoryRecords()).toEqual([]);
  });

  it("strips unexpected fields from existing browser records", () => {
    window.localStorage.setItem(
      "scamshield-analysis-history-v1",
      JSON.stringify([
        {
          id: "local-1",
          module: "email",
          risk: "medium",
          createdAt: new Date().toISOString(),
          submittedContent: "private message text",
        },
      ]),
    );

    expect(getHistoryRecords()).toEqual([
      expect.objectContaining({
        id: "local-1",
        module: "email",
        risk: "medium",
      }),
    ]);
    expect(getHistoryRecords()[0]).not.toHaveProperty("submittedContent");
    expect(getHistoryRecords()[0]?.findings).toEqual([]);
  });

  it("rejects finding codes that do not belong to the stored module", () => {
    window.localStorage.setItem(
      "scamshield-analysis-history-v1",
      JSON.stringify([
        {
          id: "local-1",
          module: "message",
          risk: "medium",
          createdAt: new Date().toISOString(),
          findings: ["insecure_http"],
        },
      ]),
    );

    expect(() => getHistoryRecords()).toThrow(
      "Stored analysis history is invalid.",
    );
  });
});
