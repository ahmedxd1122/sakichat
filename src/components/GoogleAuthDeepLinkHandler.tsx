import { useEffect, useRef } from "react";
import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { useAuthActions } from "@convex-dev/auth/react";
import { toast } from "../lib/toast";

// Android can deliver the same callback via appUrlOpen and getLaunchUrl.
// Keep this guard outside the component so React remounts cannot replay a code.
const handledOAuthCodes = new Set<string>();
const MAX_HANDLED_CODES = 8;

/** Completes Convex Auth OAuth after Android opens the app deep link. */
export default function GoogleAuthDeepLinkHandler() {
  const { signIn } = useAuthActions();
  const processingRef = useRef(false);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const completeFromUrl = async (url?: string | null) => {
      if (!url || processingRef.current) return;
      let parsed: URL;
      try {
        parsed = new URL(url);
      } catch {
        return;
      }

      // Ignore unrelated links; only accept the registered OAuth callback.
      if (parsed.protocol !== "co.sakilive2:" || parsed.hostname !== "callback") return;

      const code = parsed.searchParams.get("code");
      if (!code || handledOAuthCodes.has(code)) return;

      // Mark before awaiting anything: the launch URL and appUrlOpen may both
      // contain this one-time authorization code.
      handledOAuthCodes.add(code);
      if (handledOAuthCodes.size > MAX_HANDLED_CODES) {
        const oldestCode = handledOAuthCodes.values().next().value;
        if (oldestCode) handledOAuthCodes.delete(oldestCode);
      }

      processingRef.current = true;
      try {
        // Convex Auth exchanges the code in-app. Browser.close() is unsafe here:
        // OAuth was started with window.location, not Capacitor Browser.open().
        await signIn(undefined, { code });
      } catch (error) {
        console.error("Google OAuth callback failed", error);
        toast.error("تعذّر إكمال تسجيل الدخول عبر Google. حاول مرة أخرى.");
      } finally {
        processingRef.current = false;
        window.dispatchEvent(new Event("saki-google-oauth-complete"));
      }
    };

    // Subscribe first so a callback arriving during app startup is not missed.
    const listenerPromise = App.addListener("appUrlOpen", (event) => {
      void completeFromUrl(event?.url);
    });

    // On cold start Capacitor also exposes the launch URL; duplicate delivery
    // is ignored by handledOAuthCodes above.
    void App.getLaunchUrl()
      .then((launch) => completeFromUrl(launch?.url))
      .catch(() => undefined);

    return () => {
      void listenerPromise.then((listener) => listener.remove());
    };
  }, [signIn]);

  return null;
}
