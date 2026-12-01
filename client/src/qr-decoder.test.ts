import { describe, expect, it } from "vitest";
import { decodeQRFile } from "./qr-decoder";

describe("QR image validation", () => {
  it("rejects unsupported image types before attempting to decode", async () => {
    const file = new File(["not an image"], "scan.svg", {
      type: "image/svg+xml",
    });

    await expect(decodeQRFile(file)).rejects.toMatchObject({
      code: "invalid_type",
    });
  });

  it("rejects images larger than the local upload limit", async () => {
    const file = new File([new Uint8Array(5 * 1024 * 1024 + 1)], "scan.png", {
      type: "image/png",
    });

    await expect(decodeQRFile(file)).rejects.toMatchObject({
      code: "too_large",
    });
  });
});
