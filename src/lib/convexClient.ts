import { ConvexReactClient } from "convex/react";

// عنوان Convex العلني مطلوب داخل نسخة Android؛ يبقى متغير البيئة أولوية للتطوير أو النشر.
const convexUrl = import.meta.env.VITE_CONVEX_URL || "https://hidden-gazelle-464.convex.cloud";
export const convex = new ConvexReactClient(convexUrl);

export const CONVEX_AUTH_OAUTH_VERIFIER_KEY = "__convexAuthOAuthVerifier";
