import { useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

const MAX_UPLOAD_BYTES = 512 * 1024 * 1024;

const MIME_BY_EXTENSION: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  heic: "image/heic",
  heif: "image/heif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  wav: "audio/wav",
  ogg: "audio/ogg",
  opus: "audio/ogg",
  flac: "audio/flac",
  mp4: "video/mp4",
  m4v: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
  mkv: "video/x-matroska",
  avi: "video/x-msvideo",
  pdf: "application/pdf",
  json: "application/json",
  zip: "application/zip",
  svga: "application/octet-stream",
  ttf: "font/ttf",
  otf: "font/otf",
  woff: "font/woff",
  woff2: "font/woff2",
};

function getContentType(file: File): string {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (extension === "svga") return "application/octet-stream";
  if (file.type && file.type !== "application/octet-stream") return file.type;
  return MIME_BY_EXTENSION[extension] ?? file.type ?? "application/octet-stream";
}

function safeErrorDetail(error: unknown): string {
  const raw = typeof error === "string"
    ? error
    : error && typeof error === "object" && "message" in error
      ? String((error as { message?: unknown }).message ?? "")
      : "";

  const detail = raw
    .split("\n")[0]
    .replace(/\[Request ID:[^\]]*\]/gi, "")
    .replace(/\[CONVEX [^\]]*\]/gi, "")
    .replace(/^(?:Server Error:\s*)?(?:Uncaught Error:\s*)?/i, "")
    .replace(/https?:\/\/\S+/gi, "[رابط مخفي]")
    .replace(/(authorization|bearer|secret|access[_ -]?key|password|token)\s*[:=]\s*\S+/gi, "$1=[مخفي]")
    .replace(/\s+/g, " ")
    .trim();

  return detail.slice(0, 100);
}

function uploadError(stage: string, error: unknown, fallback: string): Error {
  const detail = safeErrorDetail(error);
  return new Error(`${stage}: ${detail || fallback}`.slice(0, 119));
}

export function useR2Upload() {
  const generateUploadUrl = useAction(api.r2.generateUploadUrl);
  const registerObject = useMutation(api.r2.registerObject);

  const uploadFile = async (file: File, purpose: string) => {
    if (!file || typeof file.size !== "number") {
      throw new Error("تعذر قراءة الملف المحدد؛ أعد اختياره ثم حاول مجددًا");
    }
    if (file.size <= 0) {
      throw new Error("الملف فارغ؛ اختر ملفًا يحتوي على بيانات");
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error("حجم الملف يتجاوز حد التخزين (512 ميجابايت)");
    }

    const contentType = getContentType(file);
    let prepared: Awaited<ReturnType<typeof generateUploadUrl>>;
    try {
      prepared = await generateUploadUrl({
        fileName: file.name,
        contentType,
        sizeBytes: file.size,
        purpose,
      });
    } catch (error: unknown) {
      console.error("[R2] generate upload URL failed", { purpose, fileName: file.name, size: file.size, contentType, error });
      throw uploadError("تعذر تجهيز الرفع", error, "تحقق من تسجيل الدخول وإعداد التخزين ثم أعد المحاولة");
    }

    let response: Response;
    try {
      response = await fetch(prepared.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": contentType },
        body: file,
      });
    } catch (error: unknown) {
      console.error("[R2] upload request failed", { purpose, fileName: file.name, size: file.size, contentType, error });
      throw uploadError("تعذر الاتصال بالتخزين", error, "افحص الإنترنت وإعداد CORS لخدمة R2");
    }

    if (!response.ok) {
      const responseText = await response.text().catch(() => "");
      const responseError = `${response.status} ${response.statusText} ${responseText}`;
      console.error("[R2] upload rejected", { purpose, status: response.status, statusText: response.statusText, responseText });
      throw uploadError("رفض التخزين الملف", responseError, "تحقق من نوع الملف وحجمه وصلاحية رابط الرفع");
    }

    try {
      await registerObject({
        key: prepared.key,
        publicUrl: prepared.publicUrl,
        fileName: file.name,
        contentType,
        sizeBytes: file.size,
        purpose,
      });
    } catch (error: unknown) {
      console.error("[R2] register object failed", { purpose, key: prepared.key, error });
      throw uploadError("رُفع الملف لكن تعذر تسجيله", error, "تعذر حفظ بيانات الملف في الخادم");
    }

    return { key: prepared.key, url: prepared.publicUrl };
  };

  return { uploadFile };
}
