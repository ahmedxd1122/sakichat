import { useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function useR2Upload() {
  const generateUploadUrl = useAction(api.r2.generateUploadUrl);
  const registerObject = useMutation(api.r2.registerObject);

  const uploadFile = async (file: File, purpose: string) => {
    const contentType = file.type || "application/octet-stream";
    let prepared: Awaited<ReturnType<typeof generateUploadUrl>>;
    try {
      prepared = await generateUploadUrl({
        fileName: file.name,
        contentType,
        sizeBytes: file.size,
        purpose,
      });
    } catch (error: any) {
      console.error("[R2] generate upload URL failed", { purpose, fileName: file.name, size: file.size, error });
      throw new Error(`فشل تجهيز رفع R2: ${error?.message || "تعذر الاتصال بـ Convex"}`);
    }

    let response: Response;
    try {
      response = await fetch(prepared.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": contentType },
        body: file,
      });
    } catch (error: any) {
      console.error("[R2] upload request failed", { purpose, fileName: file.name, error });
      throw new Error(`فشل الاتصال بـR2 أثناء الرفع: ${error?.message || "خطأ شبكة أو CORS"}`);
    }

    if (!response.ok) {
      const responseText = await response.text().catch(() => "");
      console.error("[R2] upload rejected", { purpose, status: response.status, statusText: response.statusText, responseText });
      throw new Error(`رفض R2 رفع الملف (${response.status} ${response.statusText})${responseText ? `: ${responseText.slice(0, 180)}` : ""}`);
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
    } catch (error: any) {
      console.error("[R2] register object failed", { purpose, key: prepared.key, error });
      throw new Error(`تم رفع الملف إلى R2 لكن فشل تسجيله: ${error?.message || "خطأ Convex"}`);
    }

    return { key: prepared.key, url: prepared.publicUrl };
  };

  return { uploadFile };
}
