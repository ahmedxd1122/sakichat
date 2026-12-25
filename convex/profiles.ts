// @ts-nocheck
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

function generateSakiId(base: number): string {
  return String(base).padStart(9, "0");
}

const VIP_COST = 2000000;

const DEFAULT_AVATAR_BASE = "https://ahmedxd1122.github.io/sakichat/assets/default-avatars";
const DEFAULT_AVATAR_FILES = {
  male: ["1031", "1032", "1033", "1034", "1035", "1036", "1037", "1038", "1039", "1040"],
  female: ["1001", "1002", "1003", "1004", "1005", "1006", "1007", "1008", "1009", "1010"],
};

function getDefaultAvatarUrl(gender: "male" | "female", seed = "0") {
  const files = DEFAULT_AVATAR_FILES[gender];
  const numericSeed = [...String(seed)].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const file = files[numericSeed % files.length];
  return `${DEFAULT_AVATAR_BASE}/${gender}/${file}.webp`;
}

export const createProfile = mutation({
  args: {
    name: v.string(),
    country: v.string(),
    gender: v.union(v.literal("male"), v.literal("female")),
    avatarUrl: v.optional(v.string()),
    avatarR2Key: v.optional(v.string()),
    avatarR2Url: v.optional(v.string()),
    coverR2Key: v.optional(v.string()),
    coverR2Url: v.optional(v.string()),
    profileBgR2Key: v.optional(v.string()),
    profileBgR2Url: v.optional(v.string()),
    avatarStorageId: v.optional(v.id("_storage")),
    referralCode: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const existing = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (existing) return existing._id;
    const allProfiles = await ctx.db.query("profiles").collect();
    const baseId = 965478132 + allProfiles.length;
    const sakiId = generateSakiId(baseId);
    const defaultAvatarUrl = getDefaultAvatarUrl(args.gender, sakiId);

    // توليد كود دعوة فريد
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let myCode = "SK";
    for (let i = 0; i < 6; i++) myCode += chars[Math.floor(Math.random() * chars.length)];
    myCode += sakiId.slice(-2);

    const profileId = await ctx.db.insert("profiles", {
      userId, name: args.name, sakiId, country: args.country, gender: args.gender,
      avatarUrl: args.avatarUrl ?? args.avatarR2Url ?? defaultAvatarUrl,
      avatarStorageId: args.avatarStorageId,
      avatarR2Key: args.avatarR2Key,
      avatarR2Url: args.avatarR2Url,
      goldCoins: 5000, isActive: true, isVip: false,
      isSuperAdmin: false, isAgent: false, referralCode: myCode, createdAt: Date.now(),
    });

    // تطبيق كود الدعوة إذا أُدخل
    if (args.referralCode) {
      const referrerProfile = await ctx.db
        .query("profiles")
        .withIndex("by_referralCode", (q) => q.eq("referralCode", args.referralCode!.toUpperCase()))
        .unique();

      if (referrerProfile && referrerProfile.userId !== userId) {
        // تسجيل الدعوة في الملف الشخصي
        await ctx.db.patch(profileId, {
          referredByCode: args.referralCode.toUpperCase(),
          referredByUserId: referrerProfile.userId,
        });

        // إضافة سجل الدعوة
        await ctx.db.insert("referrals", {
          referrerId: referrerProfile.userId,
          referredId: userId,
          referralCode: args.referralCode.toUpperCase(),
          status: "active",
          chargeEarnings: 0,
          createdAt: Date.now(),
        });

        // تحديث عداد الدعوات للداعي
        const currentCount = referrerProfile.referralCount ?? 0;
        const newCount = currentCount + 1;
        await ctx.db.patch(referrerProfile._id, { referralCount: newCount });

        const REFERRAL_BONUS_COINS = 100000;
        const REFERRAL_MILESTONE = 10;

        // التحقق من الوصول لـ 10 دعوات
        if (newCount === REFERRAL_MILESTONE) {
          // مكافأة الداعي
          await ctx.db.patch(referrerProfile._id, {
            goldCoins: (referrerProfile.goldCoins ?? 0) + REFERRAL_BONUS_COINS,
            isSakiAmbassador: true,
            ambassadorSince: Date.now(),
          });
          // إطار السفير في حقيبة الداعي
          await ctx.db.insert("userStoreItems", {
            userId: referrerProfile.userId,
            type: "frame",
            name: "إطار سفير ساكي",
            imageUrl: "ambassador_frame",
            isActive: false,
            purchasedAt: Date.now(),
          });
          // إشعار للداعي
          await ctx.db.insert("notifications", {
            userId: referrerProfile.userId,
            type: "ambassador",
            title: "🌟 مبروك! أصبحت سفير ساكي",
            body: `وصلت إلى ${REFERRAL_MILESTONE} دعوات! حصلت على ${REFERRAL_BONUS_COINS.toLocaleString("en-US")} عملة ذهبية + لقب سفير ساكي + إطار حصري`,
            isRead: false,
            createdAt: Date.now(),
          });
          // مكافأة المدعو أيضاً
          await ctx.db.patch(profileId, {
            goldCoins: (5000) + REFERRAL_BONUS_COINS,
          });
          await ctx.db.insert("notifications", {
            userId,
            type: "referral_bonus",
            title: "🎁 مكافأة الدعوة",
            body: `حصلت على ${REFERRAL_BONUS_COINS.toLocaleString("en-US")} عملة ذهبية كمكافأة دعوة!`,
            isRead: false,
            createdAt: Date.now(),
          });
        }
      }
    }

    return profileId;
  },
});

export const getChatBubbleUrl = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", args.userId)).unique();
    if (!profile) return null;
    // 1. فقاعة مفعّلة من الحقيبة (أولوية قصوى)
    if (!profile.activeBubbleId) {
      // 2. فقاعة VIP تلقائية
      if (profile.isVip && profile.vipLevel) {
        const vl = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", profile.vipLevel!)).first();
        if (vl?.chatBubbleStorageId) {
          const f = await undefined;
          if (f) return f;
        }
        return vl?.chatBubbleUrl ?? null;
      }
      return null;
    }
    const bubbleIdStr = String(profile.activeBubbleId);
    if (bubbleIdStr.startsWith("aristo_")) {
      const level = parseInt(bubbleIdStr.split("_")[1]);
      if (level > 0) {
        const ac = await ctx.db.query("aristocracyLevels").withIndex("by_level", (q) => q.eq("level", level)).first();
        if (ac?.chatBubbleStorageId) {
          const fresh = await undefined;
          if (fresh) return fresh;
        }
        return ac?.chatBubbleUrl ?? null;
      }
    } else {
      try {
        const bi = await ctx.db.get(profile.activeBubbleId as any);
        if (bi) {
          if (bi.mediaStorageId) {
            const fresh = await undefined;
            if (fresh) return fresh;
          }
          return bi.mediaUrl ?? null;
        }
      } catch (_) {}
    }
    return null;
  },
});

export const getMyProfile = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const profileCandidates = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).order("desc").take(1);
    const profile = profileCandidates[0];
    if (!profile) return null;
    let avatarUrl = (profile as any).avatarR2Url ?? profile.avatarUrl;
    if (!avatarUrl && profile.avatarStorageId) {
      const freshAvatarUrl = await undefined;
      if (freshAvatarUrl) avatarUrl = freshAvatarUrl;
    }
    if (!avatarUrl) avatarUrl = getDefaultAvatarUrl(profile.gender ?? "male", profile.sakiId ?? args.userId);
    if (!avatarUrl) avatarUrl = getDefaultAvatarUrl(profile.gender ?? "male", profile.sakiId ?? userId);
    let coverUrl = (profile as any).coverR2Url ?? profile.coverUrl;
    if (!coverUrl && profile.coverStorageId) {
      const freshCoverUrl = await undefined;
      if (freshCoverUrl) coverUrl = freshCoverUrl;
    }
    const bgId = (profile as any).profileBgStorageId;
    const profileBgUrl = (profile as any).profileBgR2Url ?? (bgId ? (await undefined ?? undefined) : (profile as any).profileBgUrl);
    const sakiIdIconUrl = (profile as any).sakiIdIconR2Url ?? (profile as any).sakiIdIconUrl;
    // إعادة حساب adminTitleIconUrl من storage
    let adminTitleIconUrl = (profile as any).adminTitleIconUrl;
    const adminTitleIconStorageId = (profile as any).adminTitleIconStorageId;
    if (adminTitleIconStorageId) {
      const freshUrl = await undefined;
      if (freshUrl) adminTitleIconUrl = freshUrl;
    }
    return { ...profile, avatarUrl, coverUrl, profileBgUrl, sakiIdIconUrl, adminTitleIconUrl };
  },
});

export const getProfileByUserId = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const profileCandidates = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", args.userId)).order("desc").take(1);
    const profile = profileCandidates[0];
    if (!profile) return null;
    const viewerId = await getAuthUserId(ctx);
    const isPrivateForViewer = Boolean((profile as any).isPrivateProfile && viewerId !== profile.userId);
    if (isPrivateForViewer) {
      return {
        ...profile,
        name: "شخصي",
        sakiId: "خاص",
        avatarUrl: "/assets/privacy/private-person-icon.svg",
        avatarStorageId: undefined,
        coverUrl: undefined,
        coverStorageId: undefined,
        profileBgUrl: undefined,
        profileBgStorageId: undefined,
        country: "",
        gender: "male",
        isVip: false,
        vipLevel: 0,
        isPro: false,
        proLevel: 0,
        aristocracyLevel: 0,
        aristocracyExpiresAt: undefined,
        wealthLevel: 0,
        charismaLevel: 0,
        isSuperAdmin: false,
        isAgent: false,
        adminTitle: undefined,
        adminTitleIconUrl: undefined,
        isPrivateProfile: true,
      } as any;
    }
    let avatarUrl = (profile as any).avatarR2Url ?? profile.avatarUrl;
    if (!avatarUrl && profile.avatarStorageId) {
      const freshAvatarUrl = await undefined;
      if (freshAvatarUrl) avatarUrl = freshAvatarUrl;
    }
    let coverUrl = (profile as any).coverR2Url ?? profile.coverUrl;
    if (!coverUrl && profile.coverStorageId) {
      const freshCoverUrl = await undefined;
      if (freshCoverUrl) coverUrl = freshCoverUrl;
    }
    const sakiIdIconUrl = (profile as any).sakiIdIconR2Url ?? (profile as any).sakiIdIconUrl;
    // إعادة حساب adminTitleIconUrl من storage إذا كان موجوداً
    let adminTitleIconUrl = (profile as any).adminTitleIconUrl;
    const adminTitleIconStorageId = (profile as any).adminTitleIconStorageId;
    if (adminTitleIconStorageId) {
      const freshUrl = await undefined;
      if (freshUrl) adminTitleIconUrl = freshUrl;
    }
    const bgId = (profile as any).profileBgStorageId;
    const profileBgUrl = (profile as any).profileBgR2Url ?? (bgId ? (await undefined ?? undefined) : (profile as any).profileBgUrl);
    return { ...profile, avatarUrl, coverUrl, profileBgUrl, sakiIdIconUrl, adminTitleIconUrl };
  },
});

export const getProfileBySakiId = query({
  args: { sakiId: v.string() },
  handler: async (ctx, args) => {
    // البحث أولاً بالـ sakiId الأصلي
    let profile = await ctx.db.query("profiles").withIndex("by_sakiId", (q) => q.eq("sakiId", args.sakiId)).unique();
    // إذا لم يوجد، ابحث بالمعرف المميز (premiumSakiId)
    if (!profile) {
      const allProfiles = await ctx.db.query("profiles").collect();
      profile = allProfiles.find((p) => (p as any).premiumSakiId === args.sakiId) ?? null;
    }
    if (!profile) return null;
    const viewerId = await getAuthUserId(ctx);
    if ((profile as any).isPrivateProfile && viewerId !== profile.userId) {
      return {
        ...profile,
        name: "شخصي",
        sakiId: "خاص",
        avatarUrl: "/assets/privacy/private-person-icon.svg",
        avatarStorageId: undefined,
        coverUrl: undefined,
        coverStorageId: undefined,
        profileBgUrl: undefined,
        profileBgStorageId: undefined,
        isVip: false,
        vipLevel: 0,
        isPro: false,
        proLevel: 0,
        aristocracyLevel: 0,
        wealthLevel: 0,
        charismaLevel: 0,
        isSuperAdmin: false,
        isAgent: false,
        isPrivateProfile: true,
      } as any;
    }
    let avatarUrl = (profile as any).avatarR2Url ?? profile.avatarUrl;
    if (profile.avatarStorageId && !avatarUrl) avatarUrl = await undefined ?? undefined;
    if (!avatarUrl) avatarUrl = getDefaultAvatarUrl(profile.gender ?? "male", profile.sakiId ?? args.sakiId);
    const sakiIdIconUrl = (profile as any).sakiIdIconR2Url ?? (profile as any).sakiIdIconUrl;
    return { ...profile, avatarUrl, sakiIdIconUrl };
  },
});

export const updateProfile = mutation({
  args: {
    name: v.optional(v.string()),
    bio: v.optional(v.string()),
    country: v.optional(v.string()),
    gender: v.optional(v.union(v.literal("male"), v.literal("female"))),
    avatarUrl: v.optional(v.string()),
    avatarStorageId: v.optional(v.id("_storage")),
    avatarR2Key: v.optional(v.string()),
    avatarR2Url: v.optional(v.string()),
    coverUrl: v.optional(v.string()),
    isPrivateProfile: v.optional(v.boolean()),
    hideRoomPresence: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    await ctx.db.patch(profile._id, args);
    return profile._id;
  },
});

export const generateAvatarUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    throw new Error('Convex Storage uploads are disabled; use an R2 URL instead.');
  },
});

export const updateAvatar = mutation({
  args: { avatarStorageId: v.optional(v.id("_storage")), avatarR2Key: v.optional(v.string()), avatarR2Url: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    if (!args.avatarStorageId && !args.avatarR2Url) throw new Error("لم يتم رفع الصورة");
    const url = args.avatarR2Url ?? (args.avatarStorageId ? await undefined : undefined);
    await ctx.db.patch(profile._id, { avatarStorageId: args.avatarStorageId, avatarR2Key: args.avatarR2Key, avatarR2Url: args.avatarR2Url, avatarUrl: url ?? undefined });
    return profile._id;
  },
});

export const generateCoverUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    throw new Error('Convex Storage uploads are disabled; use an R2 URL instead.');
  },
});

export const updateCover = mutation({
  args: { coverStorageId: v.optional(v.id("_storage")), coverR2Key: v.optional(v.string()), coverR2Url: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    if (!args.coverStorageId && !args.coverR2Url) throw new Error("لم يتم رفع الغلاف");
    const url = args.coverR2Url ?? (args.coverStorageId ? await undefined : undefined);
    await ctx.db.patch(profile._id, { coverStorageId: args.coverStorageId, coverR2Key: args.coverR2Key, coverR2Url: args.coverR2Url, coverUrl: url ?? undefined });
    return profile._id;
  },
});

export const generateProfileBgUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    throw new Error('Convex Storage uploads are disabled; use an R2 URL instead.');
  },
});

export const updateProfileBg = mutation({
  args: { profileBgStorageId: v.optional(v.id("_storage")), profileBgR2Key: v.optional(v.string()), profileBgR2Url: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    if (!args.profileBgStorageId && !args.profileBgR2Url) throw new Error("لم يتم رفع الخلفية");
    const url = args.profileBgR2Url ?? (args.profileBgStorageId ? await undefined : undefined);
    const patch: Record<string, unknown> = { profileBgUrl: url ?? undefined };
    if (args.profileBgR2Url) {
      patch.profileBgR2Key = args.profileBgR2Key;
      patch.profileBgR2Url = args.profileBgR2Url;
    } else {
      patch.profileBgStorageId = args.profileBgStorageId;
      patch.profileBgR2Key = undefined;
      patch.profileBgR2Url = undefined;
    }
    await ctx.db.patch(profile._id, patch);
    return profile._id;
  },
});

export const setActiveFrame = mutation({
  args: { frameId: v.optional(v.id("storeItems")) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    await ctx.db.patch(profile._id, { activeFrameId: args.frameId });
    return profile._id;
  },
});

export const setActiveEntry = mutation({
  args: { entryId: v.optional(v.id("storeItems")) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    await ctx.db.patch(profile._id, { activeEntryId: args.entryId });
    return profile._id;
  },
});

export const setActiveBubble = mutation({
  args: { bubbleId: v.optional(v.id("storeItems")) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) throw new Error("الملف الشخصي غير موجود");
    await ctx.db.patch(profile._id, { activeBubbleId: args.bubbleId });
    return profile._id;
  },
});

export const searchProfiles = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    if (!args.query.trim()) return [];
    const allProfiles = await ctx.db.query("profiles").collect();
    const q = args.query.toLowerCase();
    return allProfiles
      .filter((p) => p.name?.toLowerCase().includes(q) || p.sakiId?.includes(q))
      .slice(0, 20)
      .map((p) => ({ _id: p._id, userId: p.userId, name: p.name, sakiId: p.sakiId, avatarUrl: (p as any).avatarR2Url ?? p.avatarUrl, isVip: p.isVip, vipLevel: p.vipLevel }));
  },
});

export const getTopProfiles = query({
  args: {},
  handler: async (ctx) => {
    const profiles = await ctx.db.query("profiles").collect();
    return profiles
      .sort((a, b) => (b.goldCoins ?? 0) - (a.goldCoins ?? 0))
      .slice(0, 50)
      .map((p) => ({ _id: p._id, userId: p.userId, name: p.name, sakiId: p.sakiId, avatarUrl: (p as any).avatarR2Url ?? p.avatarUrl, goldCoins: p.goldCoins, isVip: p.isVip, vipLevel: p.vipLevel }));
  },
});

export const updateLastOnline = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!profile) return null;
    await ctx.db.patch(profile._id, { lastOnline: Date.now() });
    return null;
  },
});

export const setAgentRole = mutation({
  args: { targetUserId: v.id("users"), isAgent: v.boolean() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const me = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).unique();
    if (!me?.isSuperAdmin) throw new Error("غير مصرح");
    const t = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", args.targetUserId)).unique();
    if (!t) throw new Error("المستخدم غير موجود");
    await ctx.db.patch(t._id, { isAgent: args.isAgent });
    return null;
  },
});
