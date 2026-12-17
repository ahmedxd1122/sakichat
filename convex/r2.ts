import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { getAuthUserId } from "@convex-dev/auth/server";
import { action, mutation } from "./_generated/server";
import { v } from "convex/values";

const MAX_FILE_SIZE_BYTES = 512 * 1024 * 1024;
const DEFAULT_ALLOWED_MIME_PREFIXES = ["image/", "video/", "audio/", "font/"];
const ALLOWED_EXACT_MIME_TYPES = new Set([
  "application/octet-stream",
  "application/zip",
  "application/pdf",
  "application/json",
]);

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`R2 غير مُعد: ${name}`);
  return value;
}

function getR2Config() {
  const accountId = requiredEnv("R2_ACCOUNT_ID");
  const bucket = requiredEnv("R2_BUCKET_NAME");
  const publicBaseUrl = requiredEnv("R2_PUBLIC_BASE_URL").replace(/\/$/, "");
  return { accountId, bucket, publicBaseUrl };
}

function isAllowedMimeType(contentType: string): boolean {
  return DEFAULT_ALLOWED_MIME_PREFIXES.some((prefix) => contentType.startsWith(prefix))
    || ALLOWED_EXACT_MIME_TYPES.has(contentType);
}

function safeFileName(name: string): string {
  return name.trim().replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120) || "file";
}

export const generateUploadUrl = action({
  args: {
    fileName: v.string(),
    contentType: v.string(),
    sizeBytes: v.number(),
    purpose: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح برفع الملفات");
    if (!args.contentType || !isAllowedMimeType(args.contentType)) {
      throw new Error("نوع الملف غير مسموح");
    }
    if (!Number.isFinite(args.sizeBytes) || args.sizeBytes <= 0 || args.sizeBytes > MAX_FILE_SIZE_BYTES) {
      throw new Error("حجم الملف غير مسموح؛ الحد الأقصى 512 ميجابايت");
    }

    const { accountId, bucket, publicBaseUrl } = getR2Config();
    const purpose = (args.purpose || "uploads").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "uploads";
    const key = `${purpose}/${userId}/${Date.now()}-${crypto.randomUUID()}-${safeFileName(args.fileName)}`;
    const client = new S3Client({
      region: "auto",
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: requiredEnv("R2_ACCESS_KEY_ID"),
        secretAccessKey: requiredEnv("R2_SECRET_ACCESS_KEY"),
      },
    });
    const uploadUrl = await getSignedUrl(
      client,
      new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: args.contentType }),
      { expiresIn: 600 },
    );

    return {
      key,
      uploadUrl,
      publicUrl: `${publicBaseUrl}/${key.split("/").map(encodeURIComponent).join("/")}`,
      expiresIn: 600,
    };
  },
});

export const registerObject = mutation({
  args: {
    key: v.string(),
    publicUrl: v.string(),
    fileName: v.string(),
    contentType: v.string(),
    sizeBytes: v.number(),
    purpose: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح بتسجيل الملف");
    if (!args.key.startsWith(`${args.purpose || "uploads"}/${userId}/`)) {
      throw new Error("مسار الملف غير صالح");
    }
    return await ctx.db.insert("r2Objects", {
      userId,
      key: args.key,
      publicUrl: args.publicUrl,
      fileName: args.fileName,
      contentType: args.contentType,
      sizeBytes: args.sizeBytes,
      purpose: args.purpose || "uploads",
      createdAt: Date.now(),
    });
  },
});
