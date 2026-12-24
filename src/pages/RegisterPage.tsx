import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "../lib/toast";
import { ARAB_COUNTRIES } from "../data/countries";
import { useDeviceFingerprint } from "../hooks/useDeviceFingerprint";
import BannedScreen from "../components/BannedScreen";

interface RegisterPageProps {
  onBack: () => void;
  isProfileSetup?: boolean;
}

const DEFAULT_AVATAR_BASE = "/assets/default-avatars";
const DEFAULT_AVATAR_FILES = {
  male: ["1031", "1032", "1033", "1034", "1035", "1036", "1037", "1038", "1039", "1040"],
  female: ["1001", "1002", "1003", "1004", "1005", "1006", "1007", "1008", "1009", "1010"],
} as const;

// مكوّن التحقق من كود الدعوة
function ReferralCodeChecker({ code }: { code: string }) {
  const result = useQuery(
    api.referrals.validateReferralCode,
    code.length >= 4 ? { code } : "skip"
  );
  if (!result && code.length >= 4) {
    return <p className="text-xs mt-1" style={{ color: "#ef4444" }}>كود الدعوة غير صحيح</p>;
  }
  if (result?.valid) {
    return (
      <p className="text-xs mt-1" style={{ color: "#22c55e" }}>
        ✅ كود صحيح - صديقك: {result.referrerName}
      </p>
    );
  }
  return null;
}

export default function RegisterPage({ onBack, isProfileSetup }: RegisterPageProps) {
  const createProfile = useMutation(api.profiles.createProfile);
  const fingerprint = useDeviceFingerprint();
  const registrationCheck = useQuery(
    api.appBan.checkRegistrationAllowed,
    fingerprint ? { fingerprint } : "skip"
  );

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "">("");
  const [referralCode, setReferralCode] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string>("");
  const [showAvatarSheet, setShowAvatarSheet] = useState(false);
  const [loading, setLoading] = useState(false);
  const defaultAvatarUrls = gender
    ? DEFAULT_AVATAR_FILES[gender].map(file => `${DEFAULT_AVATAR_BASE}/${gender}/${file}.webp`)
    : [];
  const displayedAvatarPreview = avatarPreview || defaultAvatarUrls[0] || "";

  // Block registration if device is banned
  if (fingerprint && registrationCheck && !registrationCheck.allowed) {
    return (
      <BannedScreen
        reason={registrationCheck.reason ?? "هذا الجهاز محظور من إنشاء حسابات جديدة"}
        type="device"
      />
    );
  }

  const handleSubmit = async () => {
    if (!name.trim()) { toast.error("أدخل اسمك"); return; }
    if (!country) { toast.error("اختر دولتك"); return; }
    if (!gender) { toast.error("اختر جنسك"); return; }

    setLoading(true);
    try {
      await createProfile({
        name: name.trim(),
        country,
        gender: gender as "male" | "female",
        avatarUrl: avatarPreview || undefined,
        referralCode: referralCode.trim() || undefined,
      });
      toast.success("تم إنشاء الحساب بنجاح! 🎉");
    } catch (e: any) {
      toast.error(e.message || "حدث خطأ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center px-6 py-8 overflow-y-auto"
      dir="rtl"
      style={{
        background: "linear-gradient(180deg, #0b2a5b 0%, #1aa6a6 100%)",
        fontFamily: "'Cairo', sans-serif",
      }}
    >
      <div className="w-full max-w-[340px] flex flex-col items-center py-4">

        <h1 className="text-white font-black text-xl mb-1">إكمال معلوماتك</h1>
        <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
          أضف صورتك وبياناتك الشخصية
        </p>

        {/* ── Avatar Picker ── */}
        <div
          className="mb-2 relative cursor-pointer"
          onClick={() => {
            if (!gender) {
              toast.error("اختر الجنس أولاً");
              return;
            }
            setShowAvatarSheet(true);
          }}
          style={{ width: 100, height: 100 }}
        >
          <div style={{
            width: 100, height: 100, borderRadius: "50%",
            overflow: "hidden",
            border: "3px solid rgba(255,255,255,0.85)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.35)",
            background: "rgba(255,255,255,0.15)",
            position: "relative",
          }}>
            {displayedAvatarPreview ? (
              <img src={displayedAvatarPreview} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            ) : (
              <>
                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "rgba(0,0,0,0.6)",
                  padding: "5px 0",
                  textAlign: "center",
                }}>
                  <span style={{ color: "white", fontSize: 10, fontWeight: 700 }}>اختيار صورة</span>
                </div>
              </>
            )}
          </div>
        </div>
        <p className="text-xs mb-5" style={{ color: "rgba(255,255,255,0.5)" }}>
          اختر الجنس ثم اضغط على الصورة لاختيار صورة افتراضية
        </p>

        <div className="w-full space-y-3">
          {/* Name */}
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="اسم المستخدم"
            className="w-full px-5 py-4 text-gray-800 text-sm focus:outline-none"
            style={{ borderRadius: 30, background: "rgba(255,255,255,0.92)", border: "none" }}
          />

          {/* Country */}
          <select
            value={country}
            onChange={e => setCountry(e.target.value)}
            className="w-full px-5 py-4 text-sm focus:outline-none appearance-none"
            style={{ borderRadius: 30, background: "rgba(255,255,255,0.92)", border: "none", color: country ? "#1a1a1a" : "#9ca3af" }}
          >
            <option value="" style={{ color: "#9ca3af" }}>اختر الدولة</option>
            {ARAB_COUNTRIES.map(c => (
              <option key={c.code} value={c.code}>{c.flag} {c.name}</option>
            ))}
          </select>

          {/* Gender */}
          <select
            value={gender}
            onChange={e => {
              const nextGender = e.target.value as "male" | "female" | "";
              setGender(nextGender);
              setAvatarPreview("");
              if (nextGender) setShowAvatarSheet(true);
            }}
            className="w-full px-5 py-4 text-sm focus:outline-none appearance-none"
            style={{ borderRadius: 30, background: "rgba(255,255,255,0.92)", border: "none", color: gender ? "#1a1a1a" : "#9ca3af" }}
          >
            <option value="" style={{ color: "#9ca3af" }}>اختر الجنس</option>
            <option value="male">👨 ذكر</option>
            <option value="female">👩 أنثى</option>
          </select>

          {/* Referral Code */}
          <div>
            <input
              value={referralCode}
              onChange={e => setReferralCode(e.target.value.toUpperCase())}
              placeholder="كود الدعوة (اختياري)"
              maxLength={12}
              className="w-full px-5 py-4 text-gray-800 text-sm focus:outline-none"
              style={{ borderRadius: 30, background: "rgba(255,255,255,0.92)", border: "none" }}
            />
            {referralCode && (
              <div className="px-2 mt-1">
                <ReferralCodeChecker code={referralCode} />
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 font-black text-black text-base transition-all active:scale-[0.98] disabled:opacity-50"
            style={{ background: "#FFD400", borderRadius: 30, boxShadow: "0 4px 20px rgba(255,212,0,0.4)" }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                جارٍ الحفظ...
              </span>
            ) : "حفظ والمتابعة 🚀"}
          </button>

          {!isProfileSetup && (
            <button
              onClick={onBack}
              className="w-full py-3 text-center text-sm"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              ← العودة لتسجيل الدخول
            </button>
          )}
        </div>
      </div>

      {showAvatarSheet && gender && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end"
          onClick={() => setShowAvatarSheet(false)}
        >
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.5)" }} />
          <div
            className="relative rounded-t-3xl overflow-hidden"
            style={{ background: "#fff" }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full" style={{ background: "#e5e7eb" }} />
            </div>
            <p className="text-center font-black text-gray-700 py-3 text-base border-b border-gray-100">
              اختر صورة {gender === "female" ? "الأنثى" : "الذكر"}
            </p>
            <div className="grid grid-cols-5 gap-2 p-4">
              {defaultAvatarUrls.map(url => (
                <button
                  key={url}
                  type="button"
                  aria-label="اختيار الصورة الافتراضية"
                  onClick={() => {
                    setAvatarPreview(url);
                    setShowAvatarSheet(false);
                  }}
                  className="aspect-square overflow-hidden rounded-2xl active:scale-95 transition-transform"
                  style={{ border: avatarPreview === url ? "3px solid #0b2a5b" : "2px solid #e5e7eb" }}
                >
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div style={{ height: "env(safe-area-inset-bottom, 16px)" }} />
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');
      `}</style>
    </div>
  );
}
