// @ts-nocheck
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { AristocracyName } from "../components/AristocracyBadge";
import { ProTitle } from "../components/VipBadge";
import UserAvatar from "../components/UserAvatar";
import { Page } from "../App";
import { useState } from "react";
import { formatNumber } from "../lib/formatNumber";
import { buildBadges, BadgeCard } from "../components/BadgeSystem";
import InvitePage from "./InvitePage";
import FollowersPage from "./FollowersPage";
import { useLang } from "../hooks/useLang";
import { toast } from "../lib/toast";

type IconName =
  | "wallet" | "tasks" | "heart" | "store" | "level" | "gem" | "badge"
  | "invite" | "charge" | "host" | "dashboard" | "settings";

interface MePageProps {
  setCurrentPage: (p: Page) => void;
  onOpenProfile: () => void;
  onOpenWallet: () => void;
  onOpenStore: () => void;
  onOpenPro: () => void;
  onOpenVip?: () => void;
  onOpenProSettings: () => void;
  onOpenFamily: () => void;
  onOpenAgent: () => void;
  onOpenSettings: () => void;
  onOpenEdit: () => void;
  onOpenLevel: () => void;
  onOpenVipFeatures?: () => void;
  onOpenBan?: () => void;
  onOpenAdminDashboard?: () => void;
  onOpenAristocracy?: () => void;
  onOpenCpHome?: () => void;
}

function LineIcon({ name, className = "w-5 h-5" }: { name: IconName | "copy" | "check" | "x" | "chevron-left" | "chevron-right"; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const icons: Record<string, React.ReactNode> = {
    wallet: <><path d="M3 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" /><path d="M3 6V4a2 2 0 0 1 2-2h13" /><path d="M16 13h.01" /></>,
    tasks: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="m8 12 2.5 2.5L16 9" /></>,
    heart: <><path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" /><path d="M7.5 10.5h2l1-2 1.5 4 1-2h2" /></>,
    store: <><path d="M4 8h16l-1 13H5L4 8Z" /><path d="M6 8 7 3h10l1 5" /><path d="M9 12a3 3 0 0 0 6 0" /></>,
    level: <><circle cx="12" cy="8" r="5" /><path d="m8 12-2 9 6-3 6 3-2-9" /><path d="m12 5 .8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.2 1.8-.3L12 5Z" /></>,
    gem: <><path d="m12 2 9 8-9 12L3 10l9-8Z" /><path d="m3 10 9 3 9-3M12 2v11" /></>,
    badge: <><path d="M12 3 15 6l4-.2-.2 4 3 3-3 3 .2 4-4-.2-3 3-3-3-4 .2.2-4-3-3 3-3L5 6l4 .2 3-3Z" /><path d="m9 13 2 2 4-4" /></>,
    invite: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></>,
    charge: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    host: <><path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-7h6v7" /><circle cx="12" cy="9" r="2" /></>,
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5v.2h-4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1-2.8-2.8.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3v-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1 2.8-2.8.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3h4v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1 2.8 2.8-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.2v4h-.2a1.7 1.7 0 0 0-1.5 1Z" /></>,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    x: <><path d="m6 6 12 12M18 6 6 18" /></>,
    "chevron-left": <path d="m15 18-6-6 6-6" />,
    "chevron-right": <path d="m9 18 6-6-6-6" />,
  };
  return <svg {...common}>{icons[name]}</svg>;
}

function ProfileName({ profile, aristocracyActive, aristocracyLevel, aristocracyDbName }: any) {
  if (aristocracyActive) return <AristocracyName level={aristocracyLevel} className="text-xl" dbName={aristocracyDbName}>{profile.name}</AristocracyName>;
  return <span>{profile.name || "مستخدم"}</span>;
}

function StatsRow({ followingCount, followersCount, isAdmin, onFollowing, onFollowers, onVisitors, lang }: any) {
  const visitorsCount = useQuery(api.socialLists.getMyVisitorsCount, isAdmin ? {} : "skip") ?? 0;
  const items = [
    { label: lang === "en" ? "Following" : "أتابع", value: formatNumber(followingCount), onClick: onFollowing },
    { label: lang === "en" ? "Followers" : "المتابعون", value: formatNumber(followersCount), onClick: onFollowers },
    ...(isAdmin ? [{ label: lang === "en" ? "Visitors" : "الزوار", value: formatNumber(visitorsCount), onClick: onVisitors }] : []),
  ];
  return (
    <section className="profile-stats" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }} aria-label={lang === "en" ? "Social statistics" : "الإحصائيات الاجتماعية"}>
      {items.map((item, index) => (
        <div key={item.label} className="stats-cell">
          {index > 0 && <span className="stats-divider" aria-hidden="true" />}
          <button type="button" className="stat-button item-press" onClick={item.onClick}>
            <span className="stat-number">{item.value}</span>
            <span className="stat-label">{item.label}</span>
          </button>
        </div>
      ))}
    </section>
  );
}

function BadgePage({ badges, onBack }: { badges: any[]; onBack: () => void }) {
  return (
    <div className="fixed inset-0 z-[250] flex flex-col bg-soft-gradient" dir="rtl">
      <header className="glass-header h-14 flex items-center gap-3 px-4 border-b border-slate-200/50">
        <button type="button" onClick={onBack} className="p-2 text-slate-600 item-press" aria-label="رجوع"><LineIcon name="chevron-right" /></button>
        <div><h2 className="font-bold text-slate-800">الشارات</h2><p className="text-[10px] text-slate-400">{badges.length} وسام مكتسب</p></div>
      </header>
      <div className="flex-1 overflow-y-auto p-4">
        {badges.length === 0 ? <div className="text-center py-20 text-slate-500 font-bold">لا توجد أوسمة بعد</div> : <div className="grid grid-cols-3 gap-3">{badges.map((badge: any) => <BadgeCard key={badge.id} badge={badge} size="md" />)}</div>}
      </div>
    </div>
  );
}

function MenuItem({ icon, label, action, iconClass, value, badge, isNew }: { icon: IconName; label: string; action: () => void; iconClass: string; value?: string; badge?: string; isNew?: boolean }) {
  return (
    <button type="button" onClick={action} className="menu-item item-press">
      <span className={`menu-icon ${iconClass}`}><LineIcon name={icon} className="w-5 h-5" /></span>
      <span className="menu-label">{label}</span>
      <span className="menu-trailing">
        {isNew && <span className="new-badge">جديد</span>}
        {badge && <span className="level-badge">{badge}</span>}
        {value && <span className="menu-value">{value}</span>}
        <LineIcon name="chevron-left" className="w-4 h-4" />
      </span>
    </button>
  );
}

export default function MePage({
  setCurrentPage, onOpenProfile, onOpenWallet, onOpenStore, onOpenPro,
  onOpenFamily, onOpenAgent, onOpenSettings, onOpenEdit, onOpenLevel,
  onOpenAdminDashboard, onOpenAristocracy, onOpenCpHome,
}: MePageProps) {
  const profile = useQuery(api.profiles.getMyProfile);
  const myRoom = useQuery(api.rooms.getMyRoom);
  const familyInfo = useQuery(api.families.getFamilyByUserId, profile ? { userId: profile.userId } : "skip");
  const cpHome = useQuery(api.cpHome.getCpHome, profile ? { userId: profile.userId } : "skip");
  const { lang, isRtl } = useLang();
  const [showBadges, setShowBadges] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [showFollowers, setShowFollowers] = useState<"followers" | "following" | "visitors" | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  const isPro = Boolean(profile?.isPro && (profile.proExpiresAt ?? 0) > Date.now());
  const proLevel = profile?.proLevel ?? (isPro ? 1 : 0);
  const isSuperAdmin = Boolean(profile?.isSuperAdmin);
  const isAgent = Boolean(profile?.isAgent);
  const isCustomerService = Boolean(profile?.isCustomerService);
  const wealthLevel = profile?.wealthLevel ?? 0;
  const charismaLevel = profile?.charismaLevel ?? 0;
  const aristocracyLevel = profile?.aristocracyLevel ?? 0;
  const aristocracyActive = aristocracyLevel > 0 && (profile?.aristocracyExpiresAt ?? 0) > Date.now();
  const aristocracyDbLevel = useQuery(api.aristocracyAdmin.getAristocracyConfigForUser, profile && aristocracyActive ? { level: aristocracyLevel } : "skip");

  if (!profile) return <div className="me-loading"><div className="loading-ring" /></div>;

  // بيت الحب مدخل عام في صفحة «أنا»؛ تُعرض بياناته عند توفرها وتبقى البطاقة متاحة للجميع.
  const hasActiveCp = true;
  const cpTotalGifts = Math.max(0, Number(cpHome?.totalGiftsReceived ?? 0));
  const cpLevel = Math.min(5, Math.max(1, Number(cpHome?.level ?? 1)));
  const cpCurrentThreshold = Number(cpHome?.currentThreshold ?? 0);
  const cpNextThreshold = cpHome?.nextThreshold == null ? null : Number(cpHome.nextThreshold);
  const cpProgress = cpNextThreshold == null
    ? 100
    : Math.min(100, Math.max(0, ((cpTotalGifts - cpCurrentThreshold) / Math.max(1, cpNextThreshold - cpCurrentThreshold)) * 100));
  const cpRemaining = cpNextThreshold == null ? 0 : Math.max(0, cpNextThreshold - cpTotalGifts);
  const badges = buildBadges({
    // إخفاء شارات VIP في صفحة «أنا» فقط مع الإبقاء على بيانات النظام كما هي.
    isVip: false, vipLevel: 0, vipConfig: undefined,
    isPro, proLevel, isSuperAdmin, isAgent, isActive: profile.isActive,
    wealthLevel, charismaLevel,
    familyInfo: familyInfo ? { name: familyInfo.name, role: familyInfo.role } : null,
    isRoomOwner: Boolean(myRoom),
    aristocracyLevel: aristocracyActive ? aristocracyLevel : 0,
    aristocracyExpiresAt: profile.aristocracyExpiresAt,
    isSakiAmbassador: Boolean(profile.isSakiAmbassador),
  });

  const copySakiId = async () => {
    const value = String(profile.sakiId ?? "");
    try {
      await navigator.clipboard.writeText(value);
      setToastText(lang === "en" ? "ID copied successfully" : "تم نسخ المعرف بنجاح!");
    } catch {
      toast.success(lang === "en" ? "ID copied successfully" : "تم نسخ المعرف بنجاح!");
    }
    window.setTimeout(() => setToastText(null), 2000);
  };

  if (showBadges) return <BadgePage badges={badges} onBack={() => setShowBadges(false)} />;
  if (showInvite) return <InvitePage onBack={() => setShowInvite(false)} />;
  if (showFollowers) return <FollowersPage initialTab={showFollowers} onBack={() => setShowFollowers(null)} onViewProfile={() => { setShowFollowers(null); onOpenProfile(); }} />;

  const menuItems: Array<{ icon: IconName; label: string; action: () => void; iconClass: string; value?: string; badge?: string; isNew?: boolean }> = [
    { icon: "invite", label: lang === "en" ? "Invite a friend" : "دعوة صديق", action: () => setShowInvite(true), iconClass: "menu-sky", isNew: true },
    { icon: "level", label: lang === "en" ? "PRO membership" : "عضوية PRO", action: onOpenPro, iconClass: "menu-amber", value: isPro ? `PRO ${proLevel}` : (lang === "en" ? "Explore" : "استكشف") },
    { icon: "gem", label: lang === "en" ? "Aristocracy" : "الأرستقراطية", action: () => onOpenAristocracy?.(), iconClass: "menu-orange" },
    { icon: "badge", label: lang === "en" ? "Badges" : "الشارات", action: () => setShowBadges(true), iconClass: "menu-purple" },
  ];
  if (isAgent || isSuperAdmin) menuItems.push({ icon: "charge", label: lang === "en" ? "Charge agency" : "وكالة شحن", action: onOpenAgent, iconClass: "menu-teal" });
  if (isSuperAdmin || isCustomerService) menuItems.push({ icon: "dashboard", label: lang === "en" ? "Control panel" : "لوحة التحكم", action: () => onOpenAdminDashboard?.(), iconClass: "menu-orange" });
  menuItems.push({ icon: "settings", label: lang === "en" ? "Settings" : "الإعدادات", action: onOpenSettings, iconClass: "menu-slate" });

  return (
    <div className="me-page" dir={isRtl ? "rtl" : "ltr"}>
      <header className="me-topbar">
        <div className="me-topbar-inner">
          <div className="topbar-heading">
            <button type="button" onClick={() => setCurrentPage("home")} className="topbar-back item-press" aria-label={lang === "en" ? "Back to home" : "العودة للرئيسية"}>
              <LineIcon name={isRtl ? "chevron-right" : "chevron-left"} />
            </button>
            <h1 className="topbar-title">{lang === "en" ? "Profile" : "الملف الشخصي"}</h1>
          </div>
          <button type="button" onClick={onOpenEdit} className="edit-profile-button item-press">
            <LineIcon name="settings" className="w-4 h-4" />
            <span>{lang === "en" ? "Edit profile" : "تعديل الملف الشخصي"}</span>
          </button>
        </div>
      </header>

      <main className="me-shell">
        <section className="profile-hero">
          <button type="button" onClick={onOpenProfile} className="avatar-button item-press" aria-label={lang === "en" ? "Open profile" : "فتح الملف الشخصي"}>
            <UserAvatar userId={profile.userId} avatarUrl={profile.avatarUrl} name={profile.name} size={82} showFrame isVip={false} vipLevel={0} />
          </button>
          <div className="profile-info">
            <div className="profile-heading-row">
              <h2 className="profile-name"><ProfileName profile={profile} aristocracyActive={aristocracyActive} aristocracyLevel={aristocracyLevel} aristocracyDbName={aristocracyDbLevel?.name} /></h2>
              {isPro && <ProTitle level={proLevel} size="sm" />}
            </div>
            <div className="profile-levels" aria-label={lang === "en" ? "User levels" : "مستويات المستخدم"}>
              <span className="level-pill level-wealth"><LineIcon name="wallet" className="w-3.5 h-3.5" />{lang === "en" ? "Wealth" : "ثروة"} <b>{wealthLevel}</b></span>
              <span className="level-pill level-charisma"><LineIcon name="heart" className="w-3.5 h-3.5" />{lang === "en" ? "Charisma" : "كاريزما"} <b>{charismaLevel}</b></span>
            </div>
            <button type="button" onClick={copySakiId} className="id-pill item-press" aria-label={lang === "en" ? "Copy Saki ID" : "نسخ معرف Saki"}>
              <span>ID: {profile.sakiId ?? "—"}</span>
              <LineIcon name="copy" className="w-3.5 h-3.5" />
              <span className="id-flag">{profile.country === "PS" ? "🇵🇸" : "🌐"}</span>
            </button>
          </div>
        </section>

        <StatsRow
          followingCount={profile.followingCount ?? 0}
          followersCount={profile.followersCount ?? 0}
          isAdmin={isSuperAdmin}
          onFollowing={() => setShowFollowers("following")}
          onFollowers={() => setShowFollowers("followers")}
          onVisitors={() => setShowFollowers("visitors")}
          lang={lang}
        />

        <section className="wallet-cards" aria-label={lang === "en" ? "Wallet balances" : "أرصدة المحفظة"}>
          <button type="button" className="wallet-card wallet-diamonds item-press" onClick={onOpenWallet}>
            <span className="wallet-card-copy"><small>{lang === "en" ? "Diamonds" : "ألماس"}</small><b>{formatNumber(profile.diamonds ?? 0)}</b></span>
            <span className="wallet-card-action"><span className="wallet-symbol">💎</span><LineIcon name="chevron-left" className="w-4 h-4" /></span>
            <span className="wallet-watermark">◇</span>
          </button>
          <button type="button" className="wallet-card wallet-coins item-press" onClick={onOpenWallet}>
            <span className="wallet-card-copy"><small>{lang === "en" ? "Wallet" : "المحفظة"}</small><b>{formatNumber(profile.goldCoins ?? 0)}</b></span>
            <span className="wallet-card-action"><span className="wallet-symbol">🪙</span><LineIcon name="chevron-left" className="w-4 h-4" /></span>
            <span className="wallet-watermark">◉</span>
          </button>
        </section>

        <section className="quick-grid" aria-label={lang === "en" ? "Quick actions" : "اختصارات"}>
          <button type="button" className="quick-card item-press" onClick={onOpenLevel}><span className="quick-icon quick-orange"><LineIcon name="level" /></span><span>{lang === "en" ? "Level" : "المستوى"}</span></button>
          <button type="button" className="quick-card item-press" onClick={onOpenFamily}><span className="quick-icon quick-sky"><LineIcon name="host" /></span><span>{lang === "en" ? "Host agency" : "وكالة المضيفين"}</span></button>
          <button type="button" className="quick-card item-press" onClick={() => onOpenCpHome?.()}><span className="quick-icon quick-heart"><LineIcon name="heart" /></span><span>{lang === "en" ? "Love house" : "بيت الحب"}</span></button>
          <button type="button" className="quick-card item-press" onClick={onOpenStore}><span className="quick-icon quick-store"><LineIcon name="store" /></span><span>{lang === "en" ? "Store" : "المتجر"}</span></button>
        </section>

        {hasActiveCp && (
          <section className="cp-home-entry">
            <button type="button" onClick={() => onOpenCpHome?.()} className="cp-home-button item-press" aria-label={lang === "en" ? "Open Love House" : "فتح بيت الحب"}>
              <span className="cp-home-icon"><span>⌂</span><i>♥</i></span>
              <span className="cp-home-pair" aria-label={lang === "en" ? "Couple avatars" : "صورة المستخدم والشريك"}>
                <span className="cp-mini-avatar">{cpHome?.ownerAvatarUrl ? <img src={cpHome.ownerAvatarUrl} alt="" /> : <span>{profile?.name?.[0] ?? "♥"}</span>}</span>
                <img className="cp-mini-ring" src="/assets/cp-love-ring.svg" alt="" />
                <span className="cp-mini-avatar">{cpHome?.partnerAvatarUrl ? <img src={cpHome.partnerAvatarUrl} alt="" /> : <span>{cpHome?.partnerName?.[0] ?? "♥"}</span>}</span>
              </span>
              <span className="cp-home-copy">
                <span className="cp-home-title">{lang === "en" ? "Love House" : "بيت الحب"} <b>LV.{cpLevel}</b></span>
                <span className="cp-home-subtitle">{lang === "en" ? "Tasks and progress" : "المهام والتقدم في بيت الحب"}</span>
                <span className="cp-progress-track"><span className="cp-progress-fill" style={{ width: `${cpProgress}%` }} /></span>
                <span className="cp-progress-label">{cpNextThreshold == null ? (lang === "en" ? "Level 5 completed" : "اكتمل المستوى الخامس") : (lang === "en" ? `${formatNumber(cpRemaining)} gifts to next level` : `باقي ${formatNumber(cpRemaining)} هدية للمستوى التالي`)}</span>
              </span>
              <span className="cp-home-arrow">‹</span>
            </button>
            <div className="cp-task-row">
              <span><LineIcon name="heart" className="w-4 h-4" /> {lang === "en" ? "Total gifts" : "إجمالي الهدايا"} {formatNumber(cpTotalGifts)}</span>
              <span>{cpHome?.levelName ?? (lang === "en" ? "Love House" : "بيت الحب")}</span>
            </div>
          </section>
        )}

        <section className="menu-card">
          {menuItems.map((item, index) => <div key={`${item.label}-${index}`}><MenuItem {...item} />{index < menuItems.length - 1 && <div className="menu-divider" />}</div>)}
        </section>
        <p className="me-version">{lang === "en" ? "Version 2.0.0" : "الإصدار 2.0.0"}</p>
      </main>

      {toastText && <div className="me-toast"><LineIcon name="check" className="w-4 h-4 text-teal-400" /><span>{toastText}</span></div>}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
        .me-page { position: relative; display: flex; flex: 1 1 auto; flex-direction: column; width: 100%; height: 100%; min-height: 0; max-height: 100%; overflow-x: hidden; overflow-y: auto; overscroll-behavior-y: contain; -webkit-overflow-scrolling: touch; touch-action: pan-y; padding-bottom: calc(96px + env(safe-area-inset-bottom)); color: #111827; background: linear-gradient(180deg,#f0f9ff 0%,#fff 42%,#f8fbff 100%); font-family: 'Cairo',sans-serif; -webkit-tap-highlight-color: transparent; }
        .me-topbar { position: sticky; top: 0; z-index: 40; display: flex; justify-content: center; }
        .me-topbar-inner { width: 100%; max-width: 430px; min-height: 62px; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 16px; border-bottom: 1px solid #e0f2fe; background: rgba(255,255,255,.94); box-shadow: 0 2px 12px rgba(2,132,199,.05); backdrop-filter: blur(14px); }
        .topbar-heading { display: flex; align-items: center; gap: 9px; min-width: 0; }
        .topbar-back { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; padding: 7px; border: 0; border-radius: 999px; background: #f0f9ff; color: #0369a1; }
        .topbar-title { margin: 0; color: #111827; font-size: 15px; font-weight: 900; white-space: nowrap; }
        .edit-profile-button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 36px; padding: 7px 12px; border: 0; border-radius: 999px; background: linear-gradient(100deg,#f97316,#0284c7); color: #fff; font-family: inherit; font-size: 10px; font-weight: 800; box-shadow: 0 4px 12px rgba(2,132,199,.16); }
        .me-shell { width: 100%; max-width: 430px; min-height: max-content; margin: 0 auto; padding: 18px 16px 28px; }
        .item-press { transition: transform .12s ease,background-color .15s ease,box-shadow .15s ease; }
        .item-press:active { transform: scale(.98); }
        .profile-hero { display: flex; align-items: center; gap: 14px; padding: 12px 4px 16px; }
        .avatar-button { display: flex; flex: 0 0 auto; align-items: center; justify-content: center; width: 88px; height: 88px; padding: 0; overflow: hidden; border: 0; border-radius: 50%; background: #e0f2fe; box-shadow: 0 5px 14px rgba(15,23,42,.14); }
        .profile-info { display: flex; flex: 1; min-width: 0; flex-direction: column; align-items: flex-start; gap: 6px; text-align: start; }
        .profile-heading-row { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; max-width: 100%; }
        .profile-name { margin: 0; color: #111827; font-size: 19px; line-height: 1.35; font-weight: 900; overflow-wrap: anywhere; }
        .profile-levels { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
        .level-pill { display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 999px; font-size: 9px; font-weight: 800; white-space: nowrap; }
        .level-pill b { font-size: 11px; }
        .level-wealth { color: #c2410c; background: #fff7ed; border: 1px solid #fed7aa; }
        .level-charisma { color: #0369a1; background: #f0f9ff; border: 1px solid #bae6fd; }
        .id-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 9px; border: 1px solid #e0f2fe; border-radius: 999px; background: #fff; color: #111827; font-size: 10px; font-weight: 800; letter-spacing: .02em; }
        .id-pill svg { color: #0284c7; }
        .id-flag { font-size: 12px; }
        .profile-stats { display: grid; width: 100%; margin: 3px 0 18px; padding: 11px 5px; border: 1px solid #dbeafe; border-radius: 18px; background: rgba(240,249,255,.8); text-align: center; }
        .stats-cell { position: relative; display: flex; justify-content: center; }
        .stat-button { display: flex; min-width: 0; flex-direction: column; align-items: center; gap: 1px; padding: 1px 8px; border: 0; background: transparent; font-family: inherit; }
        .stat-number { color: #111827; font-size: 18px; font-weight: 900; line-height: 1.4; }
        .stat-label { color: #475569; font-size: 10px; font-weight: 700; }
        .stats-divider { position: absolute; inset-block: 3px; inset-inline-start: 0; width: 1px; background: #dbeafe; }
        .wallet-cards { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; margin-bottom: 17px; }
        .wallet-card { position: relative; display: flex; align-items: center; justify-content: space-between; min-width: 0; min-height: 82px; padding: 12px; overflow: hidden; border: 1px solid; border-radius: 19px; font-family: inherit; text-align: start; box-shadow: 0 4px 12px rgba(15,23,42,.04); }
        .wallet-card-copy { position: relative; z-index: 1; display: flex; min-width: 0; flex-direction: column; gap: 2px; }
        .wallet-card-copy small { font-size: 10px; font-weight: 800; opacity: .86; }
        .wallet-card-copy b { font-size: 17px; font-weight: 900; line-height: 1.15; }
        .wallet-card-action { position: relative; z-index: 1; display: flex; align-items: center; gap: 5px; }
        .wallet-symbol { font-size: 24px; filter: drop-shadow(0 2px 3px rgba(0,0,0,.1)); }
        .wallet-watermark { position: absolute; inset-inline-end: -6px; inset-block-end: -19px; font-size: 66px; line-height: 1; opacity: .12; pointer-events: none; }
        .wallet-diamonds { color: #075985; border-color: #bae6fd; background: linear-gradient(135deg,#f0f9ff,#fff); }
        .wallet-coins { color: #9a3412; border-color: #fed7aa; background: linear-gradient(135deg,#fff7ed,#fff); }
        .quick-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 6px; margin-bottom: 16px; padding: 13px 7px; border: 1px solid #e0f2fe; border-radius: 19px; background: #fff; box-shadow: 0 3px 12px rgba(2,132,199,.04); }
        .quick-card { display: flex; min-width: 0; flex-direction: column; align-items: center; gap: 7px; padding: 0 2px; border: 0; background: transparent; color: #111827; font-family: inherit; font-size: 9px; font-weight: 900; line-height: 1.35; text-align: center; }
        .quick-icon { display: flex; align-items: center; justify-content: center; width: 45px; height: 45px; border-radius: 15px; }
        .quick-icon svg { width: 21px; height: 21px; }
        .quick-orange { color: #ea580c; background: #ffedd5; }
        .quick-sky { color: #0284c7; background: #e0f2fe; }
        .quick-heart { color: #e11d48; background: linear-gradient(135deg,#ffedd5,#e0f2fe); border: 1px solid #fed7aa; }
        .quick-store { color: #0369a1; background: #e0f2fe; }
        .cp-home-entry { margin-bottom: 16px; overflow: hidden; border: 1px solid #fbcfe8; border-radius: 21px; background: linear-gradient(135deg,#fff1f8 0%,#fff 48%,#f5f3ff 100%); box-shadow: 0 6px 18px rgba(236,72,153,.08); }
        .cp-home-button { display: flex; align-items: center; gap: 9px; width: 100%; padding: 12px 10px; border: 0; background: radial-gradient(circle at 8% 10%,rgba(244,114,182,.18),transparent 34%),transparent; color: #831843; font-family: inherit; text-align: start; }
        .cp-home-icon { position: relative; display: flex; flex: 0 0 auto; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 14px; background: linear-gradient(145deg,#f9a8d4,#c084fc); color: #fff; font-size: 25px; line-height: 1; box-shadow: 0 5px 12px rgba(236,72,153,.18); }
        .cp-home-icon i { position: absolute; inset-inline-end: 5px; inset-block-end: 4px; color: #ffe4e6; font-size: 11px; font-style: normal; }
        .cp-home-pair { display: inline-flex; flex: 0 0 auto; align-items: center; }
        .cp-mini-avatar { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; overflow: hidden; border: 2px solid #f9a8d4; border-radius: 999px; background: linear-gradient(135deg,#f472b6,#8b5cf6); color: #fff; font-size: 11px; font-weight: 900; }
        .cp-mini-avatar + .cp-mini-ring { margin-inline: -5px; }
        .cp-mini-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .cp-mini-ring { position: relative; z-index: 2; width: 23px; height: 23px; object-fit: contain; filter: drop-shadow(0 2px 3px rgba(236,72,153,.3)); }
        .cp-home-copy { min-width: 0; flex: 1; }
        .cp-home-title { display: flex; align-items: center; gap: 6px; color: #9d174d; font-size: 13px; font-weight: 900; }
        .cp-home-title b { padding: 2px 6px; border-radius: 999px; background: #fce7f3; color: #db2777; font-size: 8px; }
        .cp-home-subtitle { display: block; margin-top: 2px; color: #be185d; font-size: 9px; font-weight: 700; }
        .cp-progress-track { display: block; height: 6px; margin-top: 7px; overflow: hidden; border-radius: 999px; background: #fce7f3; }
        .cp-progress-fill { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg,#ec4899,#a855f7); transition: width .5s ease; }
        .cp-progress-label { display: block; margin-top: 4px; color: #be185d; font-size: 8px; font-weight: 700; }
        .cp-home-arrow { flex: 0 0 auto; color: #ec4899; font-size: 23px; line-height: 1; }
        .cp-task-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-top: 1px solid rgba(251,207,232,.7); color: #9d174d; font-size: 9px; font-weight: 800; }
        .cp-task-row span { display: inline-flex; align-items: center; gap: 5px; }
        .menu-card { display: flex; flex-direction: column; gap: 0; padding: 7px; margin-bottom: 17px; border: 1px solid #e0f2fe; border-radius: 19px; background: #fff; box-shadow: 0 3px 12px rgba(2,132,199,.04); }
        .menu-item { display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 55px; padding: 9px 10px; border: 0; border-radius: 13px; background: transparent; color: #111827; font-family: inherit; text-align: start; }
        .menu-item:hover { background: #f0f9ff; }
        .menu-icon { display: flex; flex: 0 0 auto; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 12px; }
        .menu-label { flex: 1; margin-inline: 10px; font-size: 11px; font-weight: 900; }
        .menu-trailing { display: flex; flex: 0 0 auto; align-items: center; gap: 6px; color: #64748b; }
        .menu-value { color: #475569; font-size: 9px; font-weight: 700; }
        .menu-divider { height: 1px; margin-inline: 10px; background: #e0f2fe; }
        .new-badge { padding: 2px 6px; border-radius: 999px; background: linear-gradient(135deg,#0284c7,#0ea5e9); color: #fff; font-size: 8px; font-weight: 800; }
        .level-badge { padding: 2px 7px; border-radius: 999px; background: linear-gradient(135deg,#22c55e,#16a34a); color: #fff; font-size: 9px; font-weight: 800; }
        .menu-sky { color: #0284c7; background: #e0f2fe; }
        .menu-amber { color: #ea580c; background: #fff7ed; }
        .menu-orange { color: #c2410c; background: #ffedd5; }
        .menu-purple { color: #9333ea; background: #f3e8ff; }
        .menu-teal { color: #0f766e; background: #ccfbf1; }
        .menu-slate { color: #475569; background: #f1f5f9; }
        .me-version { margin: 0; color: #94a3b8; font-family: ui-monospace,SFMono-Regular,Menlo,monospace; font-size: 9px; text-align: center; }
        .me-loading { display: flex; min-height: 100%; align-items: center; justify-content: center; background: linear-gradient(180deg,#f0f9ff,#fff); }
        .loading-ring { width: 34px; height: 34px; border: 3px solid rgba(2,132,199,.18); border-top-color: #0284c7; border-radius: 999px; animation: me-spin .8s linear infinite; }
        .me-toast { position: fixed; top: 72px; inset-inline-start: 50%; z-index: 100; display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px; background: rgba(15,23,42,.92); color: #fff; font-size: 11px; box-shadow: 0 8px 20px rgba(15,23,42,.18); transform: translateX(-50%); }
        @keyframes me-spin { to { transform: rotate(360deg); } }
        @media (max-width: 350px) { .me-shell { padding-inline: 11px; } .profile-hero { gap: 10px; } .avatar-button { width: 76px; height: 76px; } .quick-grid { padding-inline: 4px; } .quick-icon { width: 40px; height: 40px; } .quick-card { font-size: 8px; } }
        @media (prefers-reduced-motion: reduce) { .item-press { transition: none; } }
      `}</style>
    </div>
  );
}
