import jsQR from "jsqr";

const maximumFileSize = 5 * 1024 * 1024;
const maximumImageSide = 4096;
const maximumImagePixels = 16 * 1024 * 1024;
const supportedImageTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

export type QRScanErrorCode =
  | "invalid_type"
  | "too_large"
  | "invalid_image"
  | "too_many_pixels"
  | "decode_failed";

export class QRScanError extends Error {
  constructor(readonly code: QRScanErrorCode) {
    super(code);
    this.name = "QRScanError";
  }
}

type NativeQRDetector = {
  detect(source: CanvasImageSource): Promise<Array<{ rawValue: string }>>;
};

type NativeQRDetectorConstructor = {
  new (options: { formats: string[] }): NativeQRDetector;
  getSupportedFormats(): Promise<string[]>;
};

export async function decodeQRFile(file: File): Promise<string[]> {
  if (!supportedImageTypes.has(file.type)) {
    throw new QRScanError("invalid_type");
  }
  if (file.size === 0) {
    throw new QRScanError("invalid_image");
  }
  if (file.size > maximumFileSize) {
    throw new QRScanError("too_large");
  }

  const image = await loadImage(file);
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  if (
    width === 0 ||
    height === 0 ||
    width > maximumImageSide ||
    height > maximumImageSide ||
    width * height > maximumImagePixels
  ) {
    throw new QRScanError("too_many_pixels");
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new QRScanError("decode_failed");
  }
  try {
    context.drawImage(image, 0, 0);
  } catch {
    throw new QRScanError("decode_failed");
  }

  let nativeFailed = false;
  const Detector = (
    window as Window & { BarcodeDetector?: NativeQRDetectorConstructor }
  ).BarcodeDetector;
  if (Detector) {
    try {
      const formats = await Detector.getSupportedFormats();
      if (formats.includes("qr_code")) {
        const detector = new Detector({ formats: ["qr_code"] });
        const detections = await detector.detect(canvas);
        const contents = detections
          .map((detection) => detection.rawValue.trim())
          .filter(Boolean);
        if (contents.length > 0) return contents;
      }
    } catch {
      nativeFailed = true;
    }
  }

  try {
    const imageData = context.getImageData(0, 0, width, height);
    const result = jsQR(imageData.data, width, height, {
      inversionAttempts: "attemptBoth",
    });
    if (result?.data) return [result.data];
  } catch {
    throw new QRScanError("decode_failed");
  }

  if (nativeFailed) {
    throw new QRScanError("decode_failed");
  }
  return [];
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectURL = URL.createObjectURL(file);
    const image = new Image();
    const releaseURL = () => URL.revokeObjectURL(objectURL);
    image.onload = () => {
      releaseURL();
      resolve(image);
    };
    image.onerror = () => {
      releaseURL();
      reject(new QRScanError("invalid_image"));
    };
    try {
      image.src = objectURL;
    } catch {
      releaseURL();
      reject(new QRScanError("invalid_image"));
    }
  });
}
