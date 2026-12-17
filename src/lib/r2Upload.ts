import { useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function useR2Upload() {
  const generateUploadUrl = useAction(api.r2.generateUploadUrl);
  const registerObject = useMutation(api.r2.registerObject);

  const uploadFile = async (file: File, purpose: string) => {
    const prepared = await generateUploadUrl({
      fileName: file.name,
      contentType: file.type || "application/octet-stream",
      sizeBytes: file.size,
      purpose,
    });

    const response = await fetch(prepared.uploadUrl, {
      method: "PUT",
      headers: { "Content-Type": file.type || "application/octet-stream" },
      body: file,
    });
    if (!response.ok) throw new Error("فشل رفع الملف إلى التخزين");

    await registerObject({
      key: prepared.key,
      publicUrl: prepared.publicUrl,
      fileName: file.name,
      contentType: file.type || "application/octet-stream",
      sizeBytes: file.size,
      purpose,
    });

    return { key: prepared.key, url: prepared.publicUrl };
  };

  return { uploadFile };
}
