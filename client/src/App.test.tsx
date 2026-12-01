import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { decodeQRFile } from "./qr-decoder";

vi.mock("./qr-decoder", () => ({
  QRScanError: class QRScanError extends Error {
    constructor(readonly code: string) {
      super(code);
    }
  },
  decodeQRFile: vi.fn(),
}));

function renderApp() {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

beforeEach(() => {
  window.localStorage.clear();
});

describe("ScamShield dashboard foundation", () => {
  it("shows the completed modules as available", () => {
    renderApp();

    expect(
      screen.getByRole("heading", {
        name: "A clearer view of your digital safety.",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Planned")).not.toBeInTheDocument();
    expect(screen.getAllByText("Available").length).toBeGreaterThan(10);
    expect(
      screen.getByText(
        "Practical analysis tools, personal safety guidance, and learning modules.",
      ),
    ).toBeInTheDocument();
  });

  it("switches the dashboard language", () => {
    renderApp();

    fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
      target: { value: "hi" },
    });

    expect(
      screen.getByRole("heading", { name: "अपनी डिजिटल सुरक्षा को बेहतर समझें।" }),
    ).toBeInTheDocument();
  });

  it("opens the QR scanner module", async () => {
    render(
      <MemoryRouter initialEntries={["/modules/qr"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "QR Code Scanner" }),
    ).toBeInTheDocument();
    expect(await screen.findByLabelText("QR image")).toBeInTheDocument();
    expect(
      screen.getByText(/Choose a QR image to decode it on this device/),
    ).toBeInTheDocument();
  });

  it("runs local message checks without requesting network access", () => {
    render(
      <MemoryRouter initialEntries={["/modules/message"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Message text" }), {
      target: { value: "Please share your OTP to keep your account active." },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Check message locally" }),
    );

    expect(screen.getByText("High concern")).toBeInTheDocument();
    expect(screen.getAllByText(/share your OTP/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("button", { name: "Request AI explanation" }),
    ).toBeDisabled();
  });

  it("only sends content for AI analysis after explicit consent", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ code: "AI_UNAVAILABLE" }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(
      <MemoryRouter initialEntries={["/modules/message"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Message text" }), {
      target: { value: "A suspicious message that asks for an OTP." },
    });
    const requestButton = screen.getByRole("button", {
      name: "Request AI explanation",
    });
    expect(requestButton).toBeDisabled();
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.change(screen.getByRole("textbox", { name: "Message text" }), {
      target: { value: "A changed message that still requests an OTP." },
    });
    expect(requestButton).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(requestButton);
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/analyze/message",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          message: "A changed message that still requests an OTP.",
          consent: true,
        }),
      }),
    );
    expect(await screen.findByRole("status")).toHaveTextContent(
      "AI is not configured on this server.",
    );
  });

  it("checks URLs locally and never requests the submitted destination", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(
      <MemoryRouter initialEntries={["/modules/url"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "URL to check" }), {
      target: {
        value: "http://192.0.2.10/?next=https%3A%2F%2Foutside.example%2F",
      },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze URL locally" }),
    );

    expect(screen.getByText("Some warning signs")).toBeInTheDocument();
    expect(screen.getByText("IP address used as hostname")).toBeInTheDocument();
    expect(screen.getByText("External redirect parameter")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("treats active URL schemes as untrusted without navigating", () => {
    render(
      <MemoryRouter initialEntries={["/modules/url"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "URL to check" }), {
      target: { value: "javascript:alert(1)" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze URL locally" }),
    );

    expect(screen.getByText("High concern")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "This protocol is not supported.",
    );
    expect(
      screen.getByRole("heading", { name: "URL & Link Checker" }),
    ).toBeInTheDocument();
  });

  it("translates URL findings when the selected language changes", () => {
    render(
      <MemoryRouter initialEntries={["/modules/url"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
      target: { value: "hi" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: "जाँचने के लिए URL" }), {
      target: { value: "http://example.com" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "URL की स्थानीय जाँच करें" }),
    );

    expect(screen.getByText("स्थानीय URL आकलन")).toBeInTheDocument();
    expect(screen.getByText("बिना एन्क्रिप्शन वाला HTTP")).toBeInTheDocument();
  });

  it("locally analyzes decoded QR URLs without fetching or opening them", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(decodeQRFile).mockResolvedValueOnce([
      "https://example.com/?token=private-value",
    ]);
    render(
      <MemoryRouter initialEntries={["/modules/qr"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(await screen.findByLabelText("QR image"), {
      target: {
        files: [new File(["image"], "qr.png", { type: "image/png" })],
      },
    });

    expect(
      await screen.findByText("Sensitive-looking query parameter"),
    ).toBeInTheDocument();
    expect(screen.getByText(/token=%5Bhidden%5D/)).toBeInTheDocument();
    expect(screen.queryByText(/private-value/)).not.toBeInTheDocument();
    expect(document.querySelector('a[href^="https://"]')).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("displays payment details without opening a payment app or initiating payment", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(decodeQRFile).mockResolvedValueOnce([
      "upi://pay?pa=merchant%40bank&pn=Shop&am=25.00&cu=INR",
    ]);
    render(
      <MemoryRouter initialEntries={["/modules/qr"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(await screen.findByLabelText("QR image"), {
      target: {
        files: [new File(["image"], "payment.png", { type: "image/png" })],
      },
    });

    expect(await screen.findByText("merchant@bank")).toBeInTheDocument();
    expect(screen.getByText("25.00 INR")).toBeInTheDocument();
    expect(screen.getByText(/The recipient is unverified/)).toBeInTheDocument();
    expect(document.querySelector('a[href^="upi:"]')).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("renders multiple codes when the decoder finds more than one", async () => {
    vi.mocked(decodeQRFile).mockResolvedValueOnce([
      "First QR note",
      "Second QR note",
    ]);
    render(
      <MemoryRouter initialEntries={["/modules/qr"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(await screen.findByLabelText("QR image"), {
      target: {
        files: [new File(["image"], "multiple.png", { type: "image/png" })],
      },
    });

    expect(await screen.findByText("2 QR codes decoded")).toBeInTheDocument();
    expect(screen.getByText("First QR note")).toBeInTheDocument();
    expect(screen.getByText("Second QR note")).toBeInTheDocument();
  });

  it("analyzes email content and embedded links locally without fetching them", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(
      <MemoryRouter initialEntries={["/modules/email"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(
      await screen.findByRole("textbox", { name: "Sender address" }),
      { target: { value: "alerts@example.com" } },
    );
    fireEvent.change(
      await screen.findByRole("textbox", { name: "Email subject" }),
      { target: { value: "Urgent account warning" } },
    );
    fireEvent.change(
      await screen.findByRole("textbox", { name: "Email body" }),
      {
        target: {
          value:
            "Please share your OTP immediately. Open http://192.0.2.10/login and see attached invoice.exe",
        },
      },
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze email locally" }),
    );

    expect(await screen.findByText("High concern")).toBeInTheDocument();
    expect(
      screen.getByText("Sensitive credential request"),
    ).toBeInTheDocument();
    expect(screen.getByText("Link with warning patterns")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports pasted email authentication values without claiming to verify them", async () => {
    render(
      <MemoryRouter initialEntries={["/modules/email"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(
      await screen.findByRole("textbox", { name: "Email subject" }),
      { target: { value: "Your account message" } },
    );
    fireEvent.click(screen.getByText("Optional: inspect pasted email headers"));
    fireEvent.change(
      await screen.findByRole("textbox", { name: "Email headers" }),
      {
        target: {
          value:
            "From: Sender <sender@example.com>\r\nAuthentication-Results: mx.example; spf=fail; dkim=pass; dmarc=pass\r\nReceived: from mail.example",
        },
      },
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze email locally" }),
    );

    expect(screen.getByText(/fail \(reported\)/)).toBeInTheDocument();
    expect(
      screen.getByText(/Pasted header text can be edited or forged/),
    ).toBeInTheDocument();
    expect(screen.getByText("SPF=fail")).toBeInTheDocument();
  });

  it("checks phone and UPI formats without sending or retaining identifiers", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(
      <MemoryRouter initialEntries={["/modules/phone"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(
      await screen.findByRole("textbox", { name: "Phone number" }),
      { target: { value: "+91 (98765) 43210" } },
    );
    fireEvent.change(await screen.findByRole("textbox", { name: "UPI ID" }), {
      target: { value: "person@ybl" },
    });
    fireEvent.change(
      await screen.findByRole("textbox", {
        name: "Optional message or context",
      }),
      {
        target: { value: "Share your OTP immediately to receive a refund." },
      },
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Check formats locally" }),
    );

    expect(await screen.findByText("High concern")).toBeInTheDocument();
    expect(
      screen.getByText(/match a basic international format/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/resembles a basic UPI-ID structure/),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sensitive credential request"),
    ).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("translates the new email and phone modules", async () => {
    const email = render(
      <MemoryRouter initialEntries={["/modules/email"]}>
        <App />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
      target: { value: "hi" },
    });
    expect(
      await screen.findByRole("textbox", { name: "प्रेषक का पता" }),
    ).toBeInTheDocument();
    email.unmount();

    render(
      <MemoryRouter initialEntries={["/modules/phone"]}>
        <App />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
      target: { value: "bn" },
    });
    expect(
      await screen.findByRole("textbox", { name: "ফোন নম্বর" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("textbox", { name: "UPI ID" }),
    ).toBeInTheDocument();
  });

  it("scores the cyber checkup transparently and excludes not-applicable answers", async () => {
    render(
      <MemoryRouter initialEntries={["/modules/checkup"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "Cyber Safety Checkup" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Yes = 2, Not sure = 1, No = 0/),
    ).toBeInTheDocument();

    for (const yesOption of screen.getAllByRole("radio", { name: "Yes" })) {
      fireEvent.click(yesOption);
    }

    expect(screen.getByText("100%")).toBeInTheDocument();
    const notApplicable = screen.getAllByRole("radio", {
      name: "Not applicable",
    })[0];
    if (!notApplicable) throw new Error("Missing not-applicable answer.");
    fireEvent.click(notApplicable);
    expect(screen.getByText("100%")).toBeInTheDocument();
    const firstNoAnswer = screen.getAllByRole("radio", { name: "No" })[0];
    if (!firstNoAnswer) throw new Error("Missing checkup answer.");
    fireEvent.click(firstNoAnswer);
    expect(screen.getByText("91%")).toBeInTheDocument();
    expect(screen.getByText("Habits to improve")).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", {
        name: /Use long, unique passphrases/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/not a professional security audit/i),
    ).toBeInTheDocument();
  });

  it("adapts incident guidance and tracks completed response steps", async () => {
    render(
      <MemoryRouter initialEntries={["/modules/emergency"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.click(
      await screen.findByRole("button", {
        name: /I clicked a suspicious link/,
      }),
    );
    expect(
      screen.queryByText(
        /does not necessarily mean your device or account is compromised/,
      ),
    ).toBeInTheDocument();

    const followups = screen.getByRole("group", {
      name: /After clicking, did you do any of the following/,
    });
    const yesAnswers = within(followups).getAllByRole("radio", { name: "Yes" });
    const [credentials, , , otp] = yesAnswers;
    if (!credentials || !otp) throw new Error("Missing incident follow-ups.");
    fireEvent.click(credentials);
    fireEvent.click(otp);

    expect(
      screen.getByText(/change the exposed password/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /helpline 1930/i }),
    ).toHaveAttribute("href", "tel:1930");
    expect(
      screen.getByRole("link", {
        name: /Official Government of India cybercrime portal/,
      }),
    ).toHaveAttribute("href", "https://www.cybercrime.gov.in");

    const firstStep = screen.getByRole("checkbox", {
      name: /Close the page/i,
    });
    fireEvent.click(firstStep);
    expect(
      screen.getByText(/1 of \d+ steps marked complete/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/has not contacted your bank, blocked any service/),
    ).toBeInTheDocument();
  });

  it("records learning progress only after a correct scenario answer", async () => {
    render(
      <MemoryRouter initialEntries={["/modules/lab"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "Cyber Awareness Lab" }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("radio", {
        name: "Follow the message instructions immediately.",
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Not quite. Pause and verify using an official contact method you find yourself.",
    );
    expect(
      window.localStorage.getItem("scamshield-awareness-progress-v1"),
    ).toBeNull();

    fireEvent.click(
      screen.getByRole("radio", {
        name: "Pause and verify through an official source found independently.",
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
    expect(screen.getByRole("status")).toHaveTextContent("Correct.");
    expect(screen.getByText("1 of 14 topics completed")).toBeInTheDocument();
  });

  it("saves only minimal history summaries and supports review and deletion", async () => {
    render(
      <MemoryRouter initialEntries={["/modules/message"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Message text" }), {
      target: {
        value: "Please share your OTP now to keep this private account safe.",
      },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Check message locally" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Save summary on this device" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Only the tool, assessment category, matching indicator categories, timestamp, and internal record ID were saved.",
    );

    const saved = window.localStorage.getItem("scamshield-analysis-history-v1");
    expect(saved).not.toContain("share your OTP");
    expect(saved).not.toContain("private account");
    expect(saved).toContain("sensitive_request");

    fireEvent.click(screen.getByRole("link", { name: /Analysis History/ }));
    expect(
      await screen.findByRole("heading", { name: "Analysis History" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Message Analyzer").length).toBeGreaterThan(1);
    expect(screen.getByText("High concern")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Details" }));
    expect(
      screen.getByText(/Saved indicator categories:/),
    ).toBeInTheDocument();
    expect(screen.getByText(/Sensitive credential request/)).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: "Delete Message Analyzer" }),
    );
    expect(screen.getByText("No saved summaries")).toBeInTheDocument();
  });

  it("links only to the official reporting portal and explains tool limitations", async () => {
    const safety = render(
      <MemoryRouter initialEntries={["/modules/safety"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole("heading", { name: "Safety Centre" }),
    ).toBeInTheDocument();
    const portal = screen.getByRole("link", {
      name: "Open official cybercrime.gov.in",
    });
    expect(portal).toHaveAttribute("href", "https://www.cybercrime.gov.in");
    expect(portal).toHaveAttribute("rel", "noopener noreferrer");
    safety.unmount();

    render(
      <MemoryRouter initialEntries={["/modules/about"]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      await screen.findByRole("heading", { name: "About & Limitations" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/does not contact banks, block accounts, file reports/),
    ).toBeInTheDocument();
  });

  it("makes local history storage errors explicit and offers a clear action", async () => {
    window.localStorage.setItem("scamshield-analysis-history-v1", "{invalid");
    render(
      <MemoryRouter initialEntries={["/modules/history"]}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Browser storage is unavailable or contains invalid history.",
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Clear stored history" }),
    );
    expect(
      window.localStorage.getItem("scamshield-analysis-history-v1"),
    ).toBeNull();
    expect(screen.getByText("No saved summaries")).toBeInTheDocument();
  });
});
