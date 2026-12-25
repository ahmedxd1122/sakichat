import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "../lib/toast";
import { ARAB_COUNTRIES } from "../data/countries";
import { VipBadge, VipName, getVipConfig, getProConfig, SuperAdminBadge, ProTitle } from "../components/VipBadge";
import { AristocracyBadge, AristocracyName, getAristocracyConfig } from "../components/AristocracyBadge";
import UserAvatar from "../components/UserAvatar";
import { buildBadges } from "../components/BadgeSystem";
import CurrentRoomCard from "../components/CurrentRoomCard";
import { formatNumber } from "../lib/formatNumber";
import { getLevelColor } from "../lib/levelSystem";
import { LevelIconSvg } from "../components/LevelBadgeInline";
import { useR2Upload } from "../lib/r2Upload";
import ProfileMomentsTab from "./ProfileMomentsTab";
import { CustomerServiceBadge } from "../components/CustomerServiceBadge";
import { TitleBadges } from "../components/TitleBadges";
import { ContentCreatorBadgeIf } from "../components/ContentCreatorBadge";
import { AgentChargeBadgeIf } from "../components/AgentChargeBadge";
import GiftsReceivedTab from "./GiftsReceivedTab";
import SupportersSection from "./SupportersSection";
import SakiIdDisplay from "../components/SakiIdDisplay";
import BadgesTabContent from "./BadgesTabContent";
import { HostAgencyBadgeInline, HostAgencyBadgeSection } from "../components/HostAgencyBadge";
import SVGADisplay from "../components/SVGADisplay";

interface UserProfilePageProps {
  userId: Id<"users">;
  onBack: () => void;
  onMessage: (userId: Id<"users">) => void;
  onRoomSelect?: (roomId: Id<"rooms">) => void;
  hideBottomBar?: boolean;
}

type ProfileTab = "moments" | "badges" | "profile" | "gifts";

const REPORT_REASONS = [
  "محتوى مسيء أو مزعج",
  "انتحال شخصية",
  "سلوك مضايق",
  "محتوى غير لائق",
  "احتيال أو نصب",
  "أخرى",
];

const PROFILE_ASSETS = {
  houseOfLove: "/assets/profile/house-of-love-icon.png",
  cpRings: "/assets/profile/cp-diamond-rings.png",
  headerOrnament: "/assets/profile/header-ornament-gold.png",
};

function HeartIcon({ size = 20, color = "#ec4899" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

function LockIcon({ color = "#d97706" }: { color?: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <rect x="3" y="10" width="18" height="11" rx="2" />
      <path d="M7 10V7a5 5 0 0 1 10 0v3" />
    </svg>
  );
}

function SectionTitle({ icon, title, color = "#b45309" }: { icon: ReactNode; title: string; color?: string }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <span className="w-7 h-7 rounded-xl flex items-center justify-center" style={{ background: `${color}12`, color }}>{icon}</span>
      <h3 className="text-sm font-black text-slate-800">{title}</h3>
    </div>
  );
}

function LevelPill({ label, value, level, type }: { label: string; value: number; level: number; type: "wealth" | "charisma" }) {
  const config = getLevelColor(level);
  const icon = <LevelIconSvg level={level} type={type} size={32} />;
  return (
    <div className="min-w-0 rounded-2xl px-3 py-2.5" title={`${label}: LV${Math.max(0, level)}`} style={{ background: `linear-gradient(135deg,${config.primary}10,${config.secondary}08)`, border: `1px solid ${config.primary}24` }}>
      <div className="flex items-center gap-2">
        <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${config.primary}16` }}>{icon}</span>
        <div className="min-w-0">
          <p className="text-[10px] text-slate-500 font-bold truncate">LV{Math.max(0, level)}</p>
          <p className="text-xs text-slate-800 font-black truncate">{formatNumber(value)}</p>
        </div>
      </div>
    </div>
  );
}

function StatItem({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="text-center">
      <div className="text-lg font-bold text-slate-900">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

export default function UserProfilePage({ userId, onBack, onMessage, onRoomSelect, hideBottomBar = false }: UserProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
  const [localFollowing, setLocalFollowing] = useState<boolean | null>(null);
  const [followLoading, setFollowLoading] = useState(false);
  const [showMoreSheet, setShowMoreSheet] = useState(false);
  const [showReportSheet, setShowReportSheet] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [reportLoading, setReportLoading] = useState(false);
  const [blockLoading, setBlockLoading] = useState(false);
  const [bgUploading, setBgUploading] = useState(false);
  const bgFileRef = useRef<HTMLInputElement>(null);

  const profile = useQuery(api.profiles.getProfileByUserId, { userId });
  const myProfile = useQuery(api.profiles.getMyProfile);
  const isMe = myProfile?.userId === userId;
  const isFollowingQuery = useQuery(api.social.isFollowing, { targetUserId: userId });
  const followUser = useMutation(api.social.followUser);
  const recordVisit = useMutation(api.socialLists.recordProfileVisit);
  const reportUser = useMutation(api.userReports.reportUser);
  const blockUser = useMutation(api.chatBlocks.blockUser);
  const unblockUser = useMutation(api.chatBlocks.unblockUser);
  const updateProfileBackground = useMutation(api.profiles.updateProfileBg);
  const { uploadFile: uploadR2File } = useR2Upload();
  
  // Friend Logic
  const friendshipStatus = useQuery(api.friends.getFriendshipStatus, { targetUserId: userId });
  const sendFriendRequest = useMutation(api.friends.sendFriendRequest);
  const cancelFriendRequest = useMutation(api.friends.cancelFriendRequest);
  const removeFriend = useMutation(api.friends.removeFriend);
  const [friendLoading, setFriendLoading] = useState(false);

  const userMoments = useQuery(api.social.getUserMoments, { userId });
  const userReels = useQuery(api.social.getUserReels, { userId });
  const currentRoom = useQuery(api.rooms.getUserCurrentRoom, { userId });
  const cpPartner = useQuery(api.store.getActiveCpPartner, { userId });
  const familyInfo = useQuery(api.families.getFamilyByUserId, { userId });
  const topSupporters = useQuery(api.giftInventory.getTopSupporters, { userId });
  const receivedGifts = useQuery(api.giftInventory.getReceivedGiftsByUserId, { userId });
  const blockStatus = useQuery(api.chatBlocks.getBlockStatus, showMoreSheet && !isMe ? { otherUserId: userId } : "skip");
  const areFriendsQuery = useQuery(api.friends.areFriends, !isMe ? { otherUserId: userId } : "skip");
  const userVipInfo = useQuery(api.vip.getVipConfigForUser, { userId });
  const superAdminAssets = useQuery(api.superAdmin.getSuperAdminAssets, profile?.isSuperAdmin ? {} : "skip");
  const parentAgentInfo = useQuery(api.subAgents.getParentAgentForUser, profile?.isAgent ? { targetUserId: userId } : "skip");
  const rechargeTitle = useQuery(api.rechargeGifts.getUserRechargeTitle, profile && !profile.isPrivateProfile ? { userId } : "skip");

  useEffect(() => {
    if (!isMe && userId) recordVisit({ profileOwnerId: userId }).catch(() => {});
  }, [recordVisit, userId, isMe]);

  const isFollowing = localFollowing !== null ? localFollowing : (isFollowingQuery ?? false);

  const handleFollow = async () => {
    if (followLoading) return;
    setFollowLoading(true);
    try {
      const result = await followUser({ targetUserId: userId });
      setLocalFollowing(result);
      toast.success(result ? "تمت المتابعة" : "تم إلغاء المتابعة");
    } catch (error: any) {
      toast.error(error?.message ?? "تعذر تحديث المتابعة");
    } finally {
      setFollowLoading(false);
    }
  };

  const handleReport = async () => {
    if (!selectedReason) { toast.error("اختر سبب الإبلاغ"); return; }
    setReportLoading(true);
    try {
      // Fixed: Schema uses reportedId, not reportedUserId
      await reportUser({ reportedId: userId, reason: selectedReason, details: reportDetails || undefined });
      toast.success("تم إرسال البلاغ بنجاح");
      setShowReportSheet(false);
      setSelectedReason("");
      setReportDetails("");
    } catch (error: any) {
      toast.error(error?.message ?? "تعذر إرسال البلاغ");
    } finally {
      setReportLoading(false);
    }
  };

  const handleFriendAction = async () => {
    if (friendLoading || !friendshipStatus) return;
    setFriendLoading(true);
    try {
      if (friendshipStatus.status === "none") {
        await sendFriendRequest({ targetUserId: userId });
        toast.success("تم إرسال طلب الصداقة");
      } else if (friendshipStatus.status === "sent") {
        await cancelFriendRequest({ targetUserId: userId });
        toast.success("تم إلغاء طلب الصداقة");
      } else if (friendshipStatus.status === "friends") {
        if (confirm("هل تريد إزالة هذا الصديق؟")) {
          await removeFriend({ friendUserId: userId });
          toast.success("تمت إزالة الصديق");
        }
      } else if (friendshipStatus.status === "received") {
        toast.info("هذا المستخدم أرسل لك طلباً، يمكنك قبوله من صفحة الرسائل");
      }
    } catch (error: any) {
      toast.error(error?.message ?? "فشلت العملية");
    } finally {
      setFriendLoading(false);
    }
  };

  const handleBlock = async () => {
    if (blockLoading) return;
    setBlockLoading(true);
    try {
      if (blockStatus?.iBlockedThem) {
        await unblockUser({ blockedId: userId });
        toast.success("تم رفع الحظر");
      } else {
        await blockUser({ blockedId: userId });
        toast.success("تم حظر المستخدم");
      }
      setShowMoreSheet(false);
    } catch (error: any) {
      toast.error(error?.message ?? "تعذر تحديث الحظر");
    } finally {
      setBlockLoading(false);
    }
  };

  const handleBgUpload = async (file: File | null) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { toast.error("حجم الصورة يجب أن يكون أقل من 10 ميجابايت"); return; }
    setBgUploading(true);
    try {
      const uploaded = await uploadR2File(file, "profile-background");
      await updateProfileBackground({ profileBgR2Key: uploaded.key, profileBgR2Url: uploaded.url });
      toast.success("تم تحديث غلاف الملف الشخصي");
    } catch (error: any) {
      toast.error(error?.message ?? "فشل تحديث الغلاف");
    } finally {
      setBgUploading(false);
      if (bgFileRef.current) bgFileRef.current.value = "";
    }
  };

  const badges = useMemo(() => {
    if (!profile) return [];
    const isPro = Boolean((profile as any).isPro && ((profile as any).proExpiresAt ?? 0) > Date.now());
    const proLevel = (profile as any).proLevel ?? 1;
    return buildBadges({
      isPro,
      proLevel,
      isSuperAdmin: Boolean(profile.isSuperAdmin),
      isAgent: Boolean(profile.isAgent),
      isActive: profile.isActive,
      wealthLevel: profile.wealthLevel ?? 0,
      charismaLevel: profile.charismaLevel ?? 0,
      familyInfo: familyInfo ? { name: familyInfo.name, role: familyInfo.role ?? "member" } : null,
      aristocracyLevel: ((profile as any).aristocracyLevel ?? 0) > 0 ? (profile as any).aristocracyLevel : 0,
      aristocracyExpiresAt: (profile as any).aristocracyExpiresAt ?? null,
      isSakiAmbassador: Boolean((profile as any).isSakiAmbassador),
      isMomentsKing: Boolean((profile as any).isMomentsKing),
      isMomentWriter: Boolean((profile as any).isMomentWriter),
      isMillionaireTitle: Boolean((profile as any).isMillionaireTitle),
      isReelsKing: Boolean((profile as any).isReelsKing),
    });
  }, [profile, familyInfo]);

  if (!profile) {
    return (
      <div className="h-full min-h-screen flex items-center justify-center bg-white" dir="rtl">
        <div className="flex flex-col items-center gap-3"><div className="w-9 h-9 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /><p className="text-xs text-slate-400">جاري تحميل الملف الشخصي...</p></div>
      </div>
    );
  }

  const isPrivate = Boolean((profile as any).isPrivateProfile);
  const isSuperAdminViewer = Boolean(myProfile?.isSuperAdmin);
  const isFriend = areFriendsQuery ?? false;
  const canViewFull = isMe || isSuperAdminViewer || isFriend || !isPrivate;
  if (!canViewFull) {
    return (
      <div className="flex min-h-full flex-1 items-center justify-center bg-slate-950 px-6 text-center text-white" dir="rtl">
        <div className="w-full max-w-sm rounded-[32px] border border-slate-700 bg-slate-900/95 p-7 shadow-2xl">
          <img src="/assets/privacy/private-person-icon.svg" alt="شخصي" className="mx-auto h-28 w-28 rounded-full border-4 border-slate-600 object-cover shadow-[0_0_34px_rgba(71,85,105,.55)]" />
          <h1 className="mt-4 text-2xl font-black">شخصي</h1>
          <p className="mt-2 font-bold text-slate-300">هذا مستخدم خاص</p>
          <p className="mt-1 text-sm text-slate-500">لا يمكنك الدخول إلى ملفه الشخصي</p>
          <button type="button" onClick={onBack} className="mt-6 w-full rounded-2xl bg-white/10 py-3 font-black ring-1 ring-white/10">العودة</button>
        </div>
      </div>
    );
  }
  const isPro = Boolean(profile.isPro && (profile.proExpiresAt ?? 0) > Date.now());
  const proLevel = profile.proLevel ?? 1;
  const proConfig = getProConfig(isPro ? proLevel : null);
  const isVip = Boolean(profile.isVip && (!profile.vipExpiresAt || profile.vipExpiresAt > Date.now()));
  const vipLevel = profile.vipLevel ?? 1;
  const vipConfig = getVipConfig(isVip ? vipLevel : null);
  const isAgent = Boolean(profile.isAgent);
  const isSuperAdmin = Boolean(profile.isSuperAdmin);
  const country = ARAB_COUNTRIES.find((item) => item.code === profile.country);
  const wealthLevel = profile.wealthLevel ?? 0;
  const charismaLevel = profile.charismaLevel ?? 0;
  const aristocracyLevel = (profile as any).aristocracyLevel ?? 0;
  const aristocracyActive = aristocracyLevel > 0 && Boolean((profile as any).aristocracyExpiresAt && (profile as any).aristocracyExpiresAt > Date.now());
  const aristocracyConfig = getAristocracyConfig(aristocracyActive ? aristocracyLevel : null);
  const hasCp = Boolean(cpPartner && (!cpPartner.expiresAt || cpPartner.expiresAt > Date.now()));
  const accentColor = aristocracyConfig?.color ?? proConfig?.nameColor ?? vipConfig?.nameColor ?? "#d97706";
  const profileBgUrl = (profile as any).profileBgUrl ?? (profile as any).coverUrl;
  const superAdminTitle = superAdminAssets?.title ?? "سوبر أدمن";

  return (
    <div className="flex flex-col min-h-screen overflow-y-auto relative" dir="rtl"
      style={{ background: "linear-gradient(180deg,#f0e8ff 0%,#f8f4ff 30%,#fdfcfb 100%)", fontFamily: "Cairo, Tajawal, sans-serif", paddingBottom: !isMe && !hideBottomBar ? 86 : 24 }}>
      {/* غلاف البروفايل بطابع النسخة القديمة */}
      <div className="relative w-full flex-shrink-0 overflow-hidden" style={{ height: 380 }}>
        {profileBgUrl ? (
          <img src={profileBgUrl} alt="غلاف الملف الشخصي" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        ) : (
          <div className="absolute inset-0" style={{ background: aristocracyConfig?.bgGradient ?? proConfig?.bgGradient ?? "linear-gradient(160deg,#c084fc 0%,#e879f9 50%,#f0abfc 100%)" }} />
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom,rgba(0,0,0,.20) 0%,rgba(0,0,0,.04) 35%,rgba(0,0,0,.78) 100%)" }} />

        <div className="absolute top-10 right-4 z-20 flex items-center gap-2">
          <button type="button" onClick={onBack} aria-label="رجوع" className="w-10 h-10 rounded-full flex items-center justify-center active:scale-90 transition-transform"
            style={{ background: "rgba(0,0,0,.42)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.24)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
        {!isMe && (
          <button type="button" aria-label="خيارات المستخدم" onClick={() => setShowMoreSheet(true)} className="absolute top-10 left-4 z-20 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(0,0,0,.42)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.24)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>
          </button>
        )}
        {isMe && (
          <div className="absolute top-10 left-4 z-20">
            <input ref={bgFileRef} type="file" accept="image/*" className="hidden" onChange={(event) => handleBgUpload(event.target.files?.[0] ?? null)} />
            <button type="button" onClick={() => bgFileRef.current?.click()} disabled={bgUploading} className="px-3 py-2 rounded-full text-xs font-black text-white active:scale-95 disabled:opacity-60"
              style={{ background: "rgba(0,0,0,.45)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,.25)" }}>
              {bgUploading ? "جارٍ الرفع..." : "تغيير الغلاف"}
            </button>
          </div>
        )}

        <div className="absolute bottom-0 inset-x-0 px-4 pb-5 z-10 text-white">
          <div className="mb-3">
            <UserAvatar userId={userId} avatarUrl={profile.avatarUrl} name={profile.name} size={64} showFrame={true} isSuperAdmin={isSuperAdmin} isVip={isVip} vipLevel={vipLevel} />
          </div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {isVip && userVipInfo?.titleUrl && <img src={userVipInfo.titleUrl} alt="لقب VIP" className="h-[18px] object-contain" />}
            {aristocracyActive ? <AristocracyName level={aristocracyLevel} name={profile.name} className="text-xl font-black" isPro={isPro} />
              : isPro ? <VipName name={profile.name} level={proLevel} className="text-xl font-black" membership="pro" />
                : isVip ? <VipName name={profile.name} level={vipLevel} className="text-xl font-black" />
                  : <h1 className="text-xl font-black">{profile.name}</h1>}
            {profile.isDivorced && <span className="rounded-full border border-rose-200 bg-rose-500/80 px-2 py-0.5 text-[10px] font-black">💔 مطلق</span>}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <SakiIdDisplay sakiId={profile.sakiId} profile={profile as any} fontSize={11} iconSize={14} />
            {isPro && <ProTitle level={proLevel} size="sm" />}
            {isPro && <VipBadge level={proLevel} size="sm" vipConfig={userVipInfo} membership="pro" />}
            {isVip && <VipBadge level={vipLevel} size="sm" vipConfig={userVipInfo} membership="vip" />}
            {aristocracyActive && aristocracyConfig && <AristocracyBadge level={aristocracyLevel} size="sm" dbName={aristocracyConfig.nameAr} />}
            {wealthLevel > 0 && <span className="rounded-full px-2 py-0.5 text-[10px] font-black" style={{ background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.3)" }}>ثروة LV{wealthLevel}</span>}
            {charismaLevel > 0 && <span className="rounded-full px-2 py-0.5 text-[10px] font-black" style={{ background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.3)" }}>كاريزما LV{charismaLevel}</span>}
            {isSuperAdmin && <SuperAdminBadge size="sm" title={superAdminTitle} badgeUrl={superAdminAssets?.badgeUrl} adminTitle={(profile as any).adminTitle} adminTitleColor1={(profile as any).adminTitleColor1} adminTitleColor2={(profile as any).adminTitleColor2} adminTitleIconUrl={(profile as any).adminTitleIconUrl} adminTitleBg={(profile as any).adminTitleBg} />}
            {isAgent && <AgentChargeBadgeIf profile={profile} size="sm" />}
            {(profile as any).isCustomerService && <CustomerServiceBadge size="sm" />}
            <ContentCreatorBadgeIf profile={profile} size="sm" />
            <TitleBadges profile={profile} size="sm" />
            <HostAgencyBadgeInline userId={userId} size="sm" />
            {(profile as any).isSakiAmbassador && <span className="rounded-full px-2 py-0.5 text-[10px] font-black text-amber-950" style={{ background: "linear-gradient(135deg,#fde047,#fb923c)" }}>سفير ساكي</span>}
          </div>
          <div className="mt-2 flex items-center gap-3 flex-wrap text-xs text-white/90" style={{ textShadow: "0 1px 3px rgba(0,0,0,.55)" }}>
            {country && <span>{country.flag} {country.name}</span>}
            <span>المتابعون: {formatNumber(profile.followersCount ?? 0)}</span>
            {canViewFull && currentRoom && <span className="inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>في غرفة</span>}
          </div>
        </div>
      </div>

      {/* بطاقة المحتوى والتبويبات */}
      <div className="relative flex-1 rounded-t-[28px] -mt-5 z-10 bg-white" style={{ boxShadow: "0 -4px 20px rgba(0,0,0,.08)" }}>
        <div className="flex border-b px-3 pt-1 overflow-x-auto" style={{ borderColor: "#f0e8ff", scrollbarWidth: "none" }}>
          {[
            { id: "profile" as const, label: "ملف التعريف" },
            { id: "badges" as const, label: "أوسمتي" },
            { id: "moments" as const, label: "لحظات" },
            { id: "gifts" as const, label: "الهدايا" },
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className="flex-1 py-3 px-2 text-sm font-bold whitespace-nowrap transition-all"
              style={activeTab === tab.id ? { color: accentColor, borderBottom: `3px solid ${accentColor}` } : { color: "#aaa", borderBottom: "3px solid transparent" }}>
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "profile" && (
          <div className="px-4 py-4 space-y-4">
            {rechargeTitle && <div className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 px-4 py-3 text-center text-sm font-black text-rose-700 shadow-sm">
              {rechargeTitle.iconUrl ? <img src={rechargeTitle.iconUrl} alt="" className="inline-block h-6 w-6 object-contain ml-2"/> : <span className="ml-2">✦</span>}{rechargeTitle.title}
            </div>}
            {isAgent && <div className="rounded-2xl p-3 flex items-center gap-3" style={{ background: "linear-gradient(135deg,#451a03,#78350f,#b45309)", border: "1px solid rgba(251,191,36,.4)" }}>
              <AgentChargeBadgeIf profile={profile} size="md"/><div className="min-w-0"><p className="text-amber-200 text-[10px] font-bold">{parentAgentInfo ? "وكالة فرعية تابعة لـ" : "وكالة شحن رئيسية"}</p><p className="text-white text-xs font-black truncate">{parentAgentInfo?.name ?? "معتمد رسمياً من ساكي"}</p>{parentAgentInfo?.sakiId && <p className="text-amber-300 text-[9px] font-mono">#{parentAgentInfo.sakiId}</p>}</div>
            </div>}
            <HostAgencyBadgeSection userId={userId} />
            <div className="flex rounded-2xl overflow-hidden" style={{ border: "1px solid #f0e8ff" }}>
              {[
              { label: "متابِعون", value: profile.followersCount ?? 0 },
              { label: "متابَعة", value: profile.followingCount ?? 0 },
              { label: "منشورات", value: (userMoments?.length ?? 0) + (userReels?.length ?? 0) },
              { label: "زيارات", value: (profile as any).visitCount ?? 0 },
            ].map((stat, index) => <div key={stat.label} className="relative flex-1 text-center py-3">
                {index > 0 && <div className="absolute right-0 top-2 bottom-2 w-px" style={{ background: "#f0e8ff" }}/>}<div className="font-black text-lg text-slate-800">{formatNumber(stat.value)}</div><div className="text-xs text-slate-400">{stat.label}</div>
              </div>)}
            </div>
            {profile.bio && <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm"><SectionTitle title="نبذة عني" icon={<span>✦</span>} color={accentColor}/><p className="text-sm leading-7 text-slate-600">{profile.bio}</p></div>}
            <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm"><SectionTitle title="المستويات" icon={<span className="text-[10px]">LV</span>} color={accentColor}/><div className="grid grid-cols-2 gap-2"><LevelPill label="مستوى الثروة" value={wealthLevel} level={wealthLevel} type="wealth"/><LevelPill label="مستوى الكاريزما" value={charismaLevel} level={charismaLevel} type="charisma"/></div></div>
            {familyInfo && <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm"><SectionTitle title="العائلة" icon={<span>♙</span>} color="#db2777"/><div className="flex items-center gap-3 rounded-xl px-3 py-3 bg-pink-50 border border-pink-100">
              {familyInfo.avatarUrl ? <img src={familyInfo.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" loading="lazy"/> : <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-500">♙</div>}<div><p className="text-sm font-black text-slate-800">{familyInfo.name}</p><p className="text-[10px] text-slate-500">{familyInfo.role === "owner" ? "مالك العائلة" : "عضو"}</p></div>
            </div></div>}
            {topSupporters && topSupporters.length > 0 && <SupportersSection supporters={topSupporters}/>}
            <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm"><SectionTitle title="CP" icon={<HeartIcon size={16} color="#ec4899"/>} color="#ec4899"/>
              {hasCp && cpPartner ? <div className="rounded-2xl p-4" style={{ background: "linear-gradient(135deg,#fff5f7,#fdf4ff)", border: "1px dashed #f9a8d4" }}>
                <p className="text-center text-xs font-bold mb-2 text-pink-500">شريك CP</p><div className="flex items-center justify-center gap-4">
                  <div className="text-center"><UserAvatar userId={userId} avatarUrl={profile.avatarUrl} name={profile.name} size={56} showFrame={false}/><p className="mt-1 max-w-[72px] truncate text-xs font-bold text-slate-700">{profile.name}</p></div>
                  <HeartIcon size={24} color="#ec4899"/><div className="text-center"><UserAvatar userId={cpPartner.partnerUserId} avatarUrl={cpPartner.partnerAvatarUrl} name={cpPartner.partnerName} size={56} showFrame={false}/><p className="mt-1 max-w-[72px] truncate text-xs font-bold text-slate-700">{cpPartner.partnerName}</p></div>
                </div>{cpPartner.ringName && <p className="text-center text-xs mt-2 text-pink-400">{cpPartner.ringName}</p>}
              </div> : <div className="rounded-xl p-3 text-sm text-slate-500 bg-amber-50 border border-dashed border-amber-200">لا يوجد شريك CP حالياً</div>}
            </div>
            {currentRoom && <div><SectionTitle title="الغرفة الحالية" icon={<span>🎙</span>} color={accentColor}/><CurrentRoomCard room={currentRoom} onSelect={() => onRoomSelect?.(currentRoom.roomId)}/></div>}
          </div>
        )}
        {activeTab === "badges" && <BadgesTabContent userId={userId} badges={badges} accentColor={accentColor}/>}
        {activeTab === "moments" && <ProfileMomentsTab userId={userId} canViewFull={canViewFull} myProfile={myProfile} accentColor={accentColor}/>}
        {activeTab === "gifts" && <GiftsReceivedTab gifts={receivedGifts} canViewFull={canViewFull} accentColor={accentColor}/>}
      </div>

      {/* شريط التفاعل السفلي كما في التصميم القديم، باستخدام عمليات المشروع الحالي */}
      {!isMe && !hideBottomBar && <div className="fixed bottom-0 left-0 right-0 z-[80] px-4 pt-2.5" style={{ background: "rgba(255,255,255,.97)", borderTop: "1px solid #f0e8ff", backdropFilter: "blur(18px)", boxShadow: "0 -4px 24px rgba(0,0,0,.10)", paddingBottom: "calc(10px + env(safe-area-inset-bottom))" }}>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="خيارات إضافية" onClick={() => setShowMoreSheet(true)} className="w-11 h-11 rounded-full flex-shrink-0 flex flex-col items-center justify-center gap-[3px] bg-purple-50 border border-purple-100">
            <span className="w-1 h-1 rounded-full bg-purple-600"/><span className="w-1 h-1 rounded-full bg-purple-600"/><span className="w-1 h-1 rounded-full bg-purple-600"/>
          </button>
          <button type="button" onClick={handleFollow} disabled={followLoading} className="flex-1 h-11 rounded-2xl text-sm font-black disabled:opacity-50 active:scale-[.97]" style={isFollowing ? { background: "#f5f0ff", border: "1px solid #ede9fe", color: "#888" } : { background: `linear-gradient(135deg,${accentColor},#ec4899)`, color: "white", boxShadow: `0 4px 14px ${accentColor}40` }}>
            {followLoading ? "..." : isFollowing ? "تتابعه" : "متابعة"}
          </button>
          <button type="button" aria-label="إرسال رسالة" onClick={() => { if (areFriendsQuery === false) { toast.error("يجب أن تكونا أصدقاء لإرسال رسالة خاصة"); return; } onMessage(userId); }} className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center bg-blue-50 border border-blue-200">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
          </button>
          <button type="button" onClick={handleFriendAction} disabled={friendLoading || !friendshipStatus} className="flex-1 min-w-0 h-11 rounded-2xl px-2 text-xs font-black disabled:opacity-50 active:scale-[.97] bg-purple-50 border border-purple-100 text-purple-700">
            {friendLoading ? "..." : friendshipStatus?.status === "friends" ? "أصدقاء" : friendshipStatus?.status === "sent" ? "بانتظار" : friendshipStatus?.status === "received" ? "قبول من الرسائل" : "إضافة صديق"}
          </button>
          {canViewFull && currentRoom && onRoomSelect && <button type="button" aria-label="دخول الغرفة" onClick={() => onRoomSelect(currentRoom.roomId)} className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center bg-emerald-50 border border-emerald-200">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
          </button>}
        </div>
      </div>}

      {/* اللوحات السفلية للإبلاغ والحظر */}
      {showMoreSheet && <div className="fixed inset-0 z-[300] flex items-end" onClick={() => setShowMoreSheet(false)}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"/><div className="relative w-full rounded-t-3xl overflow-hidden bg-white" style={{ border: "1px solid #f0e8ff" }} onClick={(event) => event.stopPropagation()}>
          <div className="flex justify-center pt-3 pb-1"><div className="w-10 h-1 rounded-full bg-purple-200"/></div><div className="px-5 pb-8 pt-2 space-y-3">
            <h3 className="font-black text-base text-center mb-4 text-slate-800">خيارات</h3>
            <button type="button" onClick={() => { setShowMoreSheet(false); setTimeout(() => setShowReportSheet(true), 200); }} className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl bg-red-50 border border-red-100 text-right">
              <span className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-500">!</span><span className="flex-1"><b className="block text-sm text-red-500">إبلاغ</b><small className="text-slate-400">الإبلاغ عن هذا المستخدم</small></span>
            </button>
            <button type="button" onClick={handleBlock} disabled={blockLoading} className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 text-right disabled:opacity-50">
              <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">⊘</span><span className="flex-1"><b className="block text-sm text-slate-700">{blockLoading ? "جارٍ..." : blockStatus?.iBlockedThem ? "رفع الحظر" : "حظر المستخدم"}</b><small className="text-slate-400">{blockStatus?.iBlockedThem ? "إلغاء الحظر عن هذا المستخدم" : "منع هذا المستخدم من التواصل معك"}</small></span>
            </button>
            <button type="button" onClick={() => setShowMoreSheet(false)} className="w-full py-3.5 rounded-2xl font-bold text-sm bg-purple-50 border border-purple-100 text-slate-500">إلغاء</button>
          </div>
        </div>
      </div>}
      {showReportSheet && <div className="fixed inset-0 z-[300] flex items-end" onClick={() => setShowReportSheet(false)}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"/><div className="relative w-full rounded-t-3xl p-6 pb-10 bg-white" style={{ border: "1px solid #f0e8ff" }} onClick={(event) => event.stopPropagation()}>
          <div className="w-10 h-1 rounded-full mx-auto mb-5 bg-purple-200"/><h3 className="font-black text-lg mb-4 text-center text-slate-800">الإبلاغ عن المستخدم</h3>
          <div className="space-y-2 mb-4">{REPORT_REASONS.map((reason) => <button type="button" key={reason} onClick={() => setSelectedReason(reason)} className="w-full text-right px-4 py-3 rounded-xl text-sm font-bold"
            style={selectedReason === reason ? { border: "2px solid #ef4444", background: "rgba(239,68,68,.06)", color: "#ef4444" } : { background: "#f9fafb", border: "1px solid #e5e7eb", color: "#555" }}>{selectedReason === reason ? "✓ " : ""}{reason}</button>)}</div>
          <textarea value={reportDetails} onChange={(event) => setReportDetails(event.target.value)} placeholder="تفاصيل إضافية (اختياري)..." className="w-full rounded-xl px-4 py-3 text-sm resize-none mb-4 bg-slate-50 border border-slate-200 text-slate-800" rows={3}/>
          <button type="button" onClick={handleReport} disabled={!selectedReason || reportLoading} className="w-full py-4 rounded-2xl text-white font-black text-base disabled:opacity-40" style={{ background: "linear-gradient(135deg,#ef4444,#dc2626)", boxShadow: "0 4px 15px rgba(239,68,68,.3)" }}>{reportLoading ? "جارٍ الإرسال..." : "إرسال البلاغ"}</button>
        </div>
      </div>}
      <style>{`@keyframes ambassador-shimmer{0%{background-position:0% center}100%{background-position:200% center}}`}</style>
    </div>
  );
}
