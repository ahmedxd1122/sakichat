// @ts-nocheck
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const DEFAULT_VIP_PRICES: Record<number, number> = {
  1: 1_000_000, 2: 2_000_000, 3: 5_000_000, 4: 10_000_000,
  5: 13_000_000, 6: 20_000_000, 7: 30_000_000, 8: 50_000_000,
};

async function resolveVipStorageUrl(ctx: any, storageId: any) {
  if (!storageId) return undefined;
  return (await ctx.storage.getUrl(storageId)) ?? undefined;
}

async function withVipAssetUrls(ctx: any, level: any) {
  const [badgeStorageUrl, frameStorageUrl, bubbleStorageUrl, titleStorageUrl, entryStorageUrl, entryThumbnailStorageUrl] = await Promise.all([
    resolveVipStorageUrl(ctx, level.badgeStorageId), resolveVipStorageUrl(ctx, level.frameStorageId),
    resolveVipStorageUrl(ctx, level.chatBubbleStorageId), resolveVipStorageUrl(ctx, level.titleStorageId),
    resolveVipStorageUrl(ctx, level.entryStorageId), resolveVipStorageUrl(ctx, level.entryThumbnailStorageId),
  ]);
  return {
    ...level,
    badgeUrl: level.badgeR2Url ?? level.badgeUrl ?? badgeStorageUrl,
    frameUrl: level.frameR2Url ?? level.frameUrl ?? frameStorageUrl,
    chatBubbleUrl: level.chatBubbleR2Url ?? level.chatBubbleUrl ?? bubbleStorageUrl,
    titleUrl: level.titleR2Url ?? level.titleUrl ?? titleStorageUrl,
    entryUrl: level.entryR2Url ?? level.entryUrl ?? entryStorageUrl,
    entryThumbnailUrl: level.entryThumbnailR2Url ?? level.entryThumbnailUrl ?? entryThumbnailStorageUrl,
  };
}

export const getVipLevels = query({
  args: {},
  handler: async (ctx) => {
    const levels = await ctx.db.query("vipLevels").order("asc").collect();
    return await Promise.all(levels.map((level) => withVipAssetUrls(ctx, level)));
  },
});

export const getVipLevel = query({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    const level = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", args.level)).first();
    return level ? await withVipAssetUrls(ctx, level) : null;
  },
});

export const upsertVipLevel = mutation({
  args: {
    level: v.number(),
    name: v.string(),
    price: v.optional(v.number()),
    durationDays: v.optional(v.number()),
    badgeStorageId: v.optional(v.id("_storage")),
    badgeR2Key: v.optional(v.string()),
    badgeR2Url: v.optional(v.string()),
    frameStorageId: v.optional(v.id("_storage")),
    frameR2Key: v.optional(v.string()),
    frameR2Url: v.optional(v.string()),
    chatBubbleStorageId: v.optional(v.id("_storage")),
    chatBubbleR2Key: v.optional(v.string()),
    chatBubbleR2Url: v.optional(v.string()),
    titleStorageId: v.optional(v.id("_storage")),
    titleR2Key: v.optional(v.string()),
    titleR2Url: v.optional(v.string()),
    entryStorageId: v.optional(v.id("_storage")),
    entryR2Key: v.optional(v.string()),
    entryR2Url: v.optional(v.string()),
    entryThumbnailStorageId: v.optional(v.id("_storage")),
    entryThumbnailR2Key: v.optional(v.string()),
    entryThumbnailR2Url: v.optional(v.string()),
    badgeMediaType: v.optional(v.string()),
    frameMediaType: v.optional(v.string()),
    titleMediaType: v.optional(v.string()),
    entryMediaType: v.optional(v.string()),
    hasShinyName: v.boolean(),
    hasShinyFrame: v.boolean(),
    hasCustomSakiId: v.boolean(),
    hasGifAvatar: v.boolean(),
    hasCustomEntry: v.boolean(),
    hasCustomMomentCard: v.boolean(),
    canHideLastSeen: v.boolean(),
    hasVoiceEffects: v.boolean(),
    canHideRoomPresence: v.optional(v.boolean()),
    canPrivateProfile: v.optional(v.boolean()),
    dailyCoinsReward: v.number(),
    canOwnVipRoom: v.boolean(),
    maxVipRoomSeats: v.optional(v.number()),
    nameColor: v.string(),
    frameColor: v.string(),
    voiceWaveColor: v.string(),
    chatNameColor: v.optional(v.string()),
    hasRoyalSeat: v.optional(v.boolean()),
    canKickProtection: v.optional(v.boolean()),
    canBanProtection: v.optional(v.boolean()),
    canMuteProtection: v.optional(v.boolean()),
    seatOrder: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile?.isSuperAdmin) throw new Error("يجب أن تكون مشرفًا");

    const existing = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", args.level)).first();

    let badgeUrl = existing?.badgeUrl;
    let frameUrl = existing?.frameUrl;
    let chatBubbleUrl = existing?.chatBubbleUrl;
    let titleUrl = existing?.titleUrl;
    let entryUrl = existing?.entryUrl;
    let entryThumbnailUrl = existing?.entryThumbnailUrl;

    if (args.badgeStorageId) badgeUrl = await resolveVipStorageUrl(ctx, args.badgeStorageId);
    if (args.frameStorageId) frameUrl = await resolveVipStorageUrl(ctx, args.frameStorageId);
    if (args.chatBubbleStorageId) chatBubbleUrl = await resolveVipStorageUrl(ctx, args.chatBubbleStorageId);
    if (args.titleStorageId) titleUrl = await resolveVipStorageUrl(ctx, args.titleStorageId);
    if (args.entryStorageId) entryUrl = await resolveVipStorageUrl(ctx, args.entryStorageId);
    if (args.entryThumbnailStorageId) entryThumbnailUrl = await resolveVipStorageUrl(ctx, args.entryThumbnailStorageId);
    badgeUrl = args.badgeR2Url ?? badgeUrl; frameUrl = args.frameR2Url ?? frameUrl;
    chatBubbleUrl = args.chatBubbleR2Url ?? chatBubbleUrl; titleUrl = args.titleR2Url ?? titleUrl;
    entryUrl = args.entryR2Url ?? entryUrl; entryThumbnailUrl = args.entryThumbnailR2Url ?? entryThumbnailUrl;

    const badgeMediaType = args.badgeMediaType ?? existing?.badgeMediaType;
    const frameMediaType = args.frameMediaType ?? existing?.frameMediaType;
    const entryMediaType = args.entryMediaType ?? existing?.entryMediaType;

    const data: any = {
      level: args.level, name: args.name, price: args.price, durationDays: args.durationDays,
      badgeStorageId: args.badgeStorageId ?? existing?.badgeStorageId, badgeUrl, badgeMediaType, badgeR2Key: args.badgeR2Key ?? existing?.badgeR2Key, badgeR2Url: args.badgeR2Url ?? existing?.badgeR2Url,
      frameStorageId: args.frameStorageId ?? existing?.frameStorageId, frameUrl, frameMediaType, frameR2Key: args.frameR2Key ?? existing?.frameR2Key, frameR2Url: args.frameR2Url ?? existing?.frameR2Url,
      chatBubbleStorageId: args.chatBubbleStorageId ?? existing?.chatBubbleStorageId, chatBubbleUrl, chatBubbleR2Key: args.chatBubbleR2Key ?? existing?.chatBubbleR2Key, chatBubbleR2Url: args.chatBubbleR2Url ?? existing?.chatBubbleR2Url,
      titleStorageId: args.titleStorageId ?? existing?.titleStorageId, titleUrl, titleR2Key: args.titleR2Key ?? existing?.titleR2Key, titleR2Url: args.titleR2Url ?? existing?.titleR2Url,
      titleMediaType: args.titleMediaType ?? existing?.titleMediaType,
      entryStorageId: args.entryStorageId ?? existing?.entryStorageId, entryUrl, entryMediaType, entryR2Key: args.entryR2Key ?? existing?.entryR2Key, entryR2Url: args.entryR2Url ?? existing?.entryR2Url,
      entryThumbnailStorageId: args.entryThumbnailStorageId ?? existing?.entryThumbnailStorageId, entryThumbnailUrl, entryThumbnailR2Key: args.entryThumbnailR2Key ?? existing?.entryThumbnailR2Key, entryThumbnailR2Url: args.entryThumbnailR2Url ?? existing?.entryThumbnailR2Url,
      hasShinyName: args.hasShinyName, hasShinyFrame: args.hasShinyFrame,
      hasCustomSakiId: args.hasCustomSakiId, hasGifAvatar: args.hasGifAvatar,
      hasCustomEntry: args.hasCustomEntry, hasCustomMomentCard: args.hasCustomMomentCard,
      canHideLastSeen: args.canHideLastSeen, hasVoiceEffects: args.hasVoiceEffects,
      canHideRoomPresence: args.canHideRoomPresence, canPrivateProfile: args.canPrivateProfile,
      dailyCoinsReward: args.dailyCoinsReward, canOwnVipRoom: args.canOwnVipRoom,
      maxVipRoomSeats: args.maxVipRoomSeats, nameColor: args.nameColor,
      frameColor: args.frameColor, voiceWaveColor: args.voiceWaveColor, chatNameColor: args.chatNameColor,
      hasRoyalSeat: args.hasRoyalSeat, canKickProtection: args.canKickProtection,
      canBanProtection: args.canBanProtection, canMuteProtection: args.canMuteProtection, seatOrder: args.seatOrder,
    };

    if (existing) {
      await ctx.db.patch(existing._id, data);
      if (frameUrl && frameUrl !== existing.frameUrl) await _syncVipFrame(ctx, args.level, frameUrl, frameMediaType, userId);
      if (entryUrl && entryUrl !== existing.entryUrl) await _syncVipEntry(ctx, args.level, entryUrl, entryMediaType, entryThumbnailUrl, userId);
      return existing._id;
    }
    const id = await ctx.db.insert("vipLevels", { ...data, createdAt: Date.now() });
    if (frameUrl) await _syncVipFrame(ctx, args.level, frameUrl, frameMediaType, userId);
    if (entryUrl) await _syncVipEntry(ctx, args.level, entryUrl, entryMediaType, entryThumbnailUrl, userId);
    return id;
  },
});

async function _syncVipFrame(ctx: any, level: number, frameUrl: string, mediaType: string | undefined, userId: any) {
  const all = await ctx.db.query("storeItems").withIndex("by_type", (q: any) => q.eq("type", "frame")).collect();
  const name = `إطار VIP${level}`;
  const ex = all.find((i: any) => i.name === name);
  if (ex) {
    await ctx.db.patch(ex._id, { mediaUrl: frameUrl, isVipFrame: true, vipFrameMinLevel: level, mediaType });
  } else {
    await ctx.db.insert("storeItems", {
      type: "frame", name, price: 0, mediaUrl: frameUrl, isActive: true,
      frameScale: 1.3, isVipFrame: true, vipFrameMinLevel: level, mediaType,
      createdBy: userId, createdAt: Date.now(),
    });
  }
}

async function _syncVipEntry(ctx: any, level: number, entryUrl: string, mediaType: string | undefined, thumbnailUrl: string | undefined, userId: any) {
  const all = await ctx.db.query("storeItems").withIndex("by_type", (q: any) => q.eq("type", "entry")).collect();
  const name = `دخولية VIP${level}`;
  const ex = all.find((i: any) => i.name === name);
  if (ex) {
    await ctx.db.patch(ex._id, { mediaUrl: entryUrl, isVipEntry: true, vipEntryMinLevel: level, mediaType, thumbnailUrl });
  } else {
    await ctx.db.insert("storeItems", {
      type: "entry", name, price: 0, mediaUrl: entryUrl, isActive: true,
      isVipEntry: true, vipEntryMinLevel: level, mediaType, thumbnailUrl,
      createdBy: userId, createdAt: Date.now(),
    });
  }
}

export const deleteVipLevel = mutation({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile?.isSuperAdmin) throw new Error("يجب أن تكون مشرفًا");
    const existing = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", args.level)).first();
    if (existing) await ctx.db.delete(existing._id);
  },
});

export const purchaseVip = mutation({
  args: { vipLevel: v.number(), durationDays: v.number() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile) throw new Error("ملف شخصي غير موجود");
    const currentLevel = profile.vipLevel ?? 0;
    if (profile.isVip && currentLevel > args.vipLevel)
      throw new Error(`لديك بالفعل VIP${currentLevel} وهو أعلى`);
    if (profile.isVip && currentLevel === args.vipLevel)
      throw new Error(`لديك بالفعل VIP${args.vipLevel}`);
    const vipLevelConfig = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", args.vipLevel)).first();
    if (!vipLevelConfig) throw new Error("مستوى VIP غير موجود");
    const vipAssets = await withVipAssetUrls(ctx, vipLevelConfig);
    const price = vipLevelConfig?.price ?? DEFAULT_VIP_PRICES[args.vipLevel] ?? 0;
    const coins = profile.goldCoins ?? 0;
    if (coins < price) throw new Error(`رصيدك غير كافٍ. تحتاج ${price.toLocaleString("en-US")} عملة`);
    const now = Date.now();
    const expiresAt = now + args.durationDays * 24 * 60 * 60 * 1000;
    await ctx.db.patch(profile._id, {
      goldCoins: coins - price, isVip: true,
      vipLevel: args.vipLevel, vipExpiresAt: expiresAt,
    });

    if (vipAssets.frameUrl) {
      await _addFrameToBag(ctx, userId, args.vipLevel, vipAssets.frameUrl, vipLevelConfig.frameMediaType, expiresAt, now);
    }
    if (vipAssets.entryUrl) {
      await _addEntryToBag(ctx, userId, args.vipLevel, vipAssets.entryUrl, vipLevelConfig.entryMediaType, vipAssets.entryThumbnailUrl, expiresAt, now);
    }

    await ctx.db.insert("notifications", {
      userId, type: "system",
      title: `🎉 مرحباً بك في ${vipLevelConfig.name}`,
      body: `تم تفعيل ${vipLevelConfig.name} لمدة ${args.durationDays} يوم`,
      isRead: false, createdAt: now,
    });
    return { success: true };
  },
});

async function _addFrameToBag(ctx: any, userId: any, level: number, frameUrl: string, mediaType: string | undefined, expiresAt: number, now: number) {
  const frameName = `إطار VIP${level}`;
  const allFrames = await ctx.db.query("storeItems").withIndex("by_type", (q: any) => q.eq("type", "frame")).collect();
  let frameItem = allFrames.find((i: any) => i.name === frameName);
  if (!frameItem) {
    const newId = await ctx.db.insert("storeItems", {
      type: "frame", name: frameName, price: 0,
      mediaUrl: frameUrl, isActive: true, frameScale: 1.3,
      isVipFrame: true, vipFrameMinLevel: level, mediaType,
      createdBy: userId, createdAt: now,
    });
    frameItem = await ctx.db.get(newId);
  }
  if (frameItem) {
    const userFrames = await ctx.db.query("userStoreItems")
      .withIndex("by_user_and_type", (q: any) => q.eq("userId", userId).eq("type", "frame"))
      .collect();
    const alreadyHas = userFrames.some((i: any) => i.storeItemId === frameItem._id);
    if (!alreadyHas) {
      await ctx.db.insert("userStoreItems", {
        userId, storeItemId: frameItem._id, type: "frame",
        purchasedAt: now, expiresAt, isActive: false,
      });
    }
  }
}

async function _addEntryToBag(ctx: any, userId: any, level: number, entryUrl: string, mediaType: string | undefined, thumbnailUrl: string | undefined, expiresAt: number, now: number) {
  const entryName = `دخولية VIP${level}`;
  const allEntries = await ctx.db.query("storeItems").withIndex("by_type", (q: any) => q.eq("type", "entry")).collect();
  let entryItem = allEntries.find((i: any) => i.name === entryName);
  if (!entryItem) {
    const newId = await ctx.db.insert("storeItems", {
      type: "entry", name: entryName, price: 0,
      mediaUrl: entryUrl, isActive: true,
      isVipEntry: true, vipEntryMinLevel: level, mediaType, thumbnailUrl,
      createdBy: userId, createdAt: now,
    });
    entryItem = await ctx.db.get(newId);
  }
  if (entryItem) {
    const userEntries = await ctx.db.query("userStoreItems")
      .withIndex("by_user_and_type", (q: any) => q.eq("userId", userId).eq("type", "entry"))
      .collect();
    const alreadyHas = userEntries.some((i: any) => i.storeItemId === entryItem._id);
    if (!alreadyHas) {
      await ctx.db.insert("userStoreItems", {
        userId, storeItemId: entryItem._id, type: "entry",
        purchasedAt: now, expiresAt, isActive: false,
      });
    }
  }
}

export const upgradeUserVip = mutation({
  args: { targetSakiId: v.string(), vipLevel: v.number(), durationDays: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const agentProfile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!agentProfile?.isAgent && !agentProfile?.isSuperAdmin) throw new Error("يجب أن تكون وكيلاً");
    const targetProfile = await ctx.db.query("profiles").withIndex("by_sakiId", (q) => q.eq("sakiId", args.targetSakiId)).first();
    if (!targetProfile) throw new Error("المستخدم غير موجود");
    const vipLevel = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", args.vipLevel)).first();
    if (!vipLevel) throw new Error("مستوى VIP غير موجود");
    const vipAssets = await withVipAssetUrls(ctx, vipLevel);
    const now = Date.now();
    const expiresAt = args.durationDays ? now + args.durationDays * 24 * 60 * 60 * 1000 : null;
    await ctx.db.patch(targetProfile._id, { isVip: true, vipLevel: args.vipLevel, vipExpiresAt: expiresAt ?? undefined });

    const exp = expiresAt ?? now + 365 * 86400000;
    if (vipAssets.frameUrl) {
      await _addFrameToBag(ctx, targetProfile.userId, args.vipLevel, vipAssets.frameUrl, vipLevel.frameMediaType, exp, now);
    }
    if (vipAssets.entryUrl) {
      await _addEntryToBag(ctx, targetProfile.userId, args.vipLevel, vipAssets.entryUrl, vipLevel.entryMediaType, vipAssets.entryThumbnailUrl, exp, now);
    }

    await ctx.db.insert("notifications", {
      userId: targetProfile.userId, type: "system",
      title: `🎉 تم ترقيتك إلى ${vipLevel.name}`,
      body: `تهانينا! لقد تم ترقيتك إلى ${vipLevel.name}`,
      isRead: false, createdAt: now,
    });
    return { success: true };
  },
});

export const generateVipBadgeUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile?.isSuperAdmin) throw new Error("يجب أن تكون مشرفًا");
    throw new Error('Convex Storage uploads are disabled; use an R2 URL instead.');
  },
});

export const getMyVipInfo = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile?.isVip || !profile.vipLevel) return null;
    const vipLevel = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", profile.vipLevel!)).first();
    return {
      level: profile.vipLevel,
      expiresAt: profile.vipExpiresAt,
      config: vipLevel ? await withVipAssetUrls(ctx, vipLevel) : vipLevel,
      lastVipDailyClaim: (profile as any).lastVipDailyClaim ?? 0,
    };
  },
});

export const getVipConfigForUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", args.userId)).unique();
    if (!profile?.isVip || !profile.vipLevel) return null;
    const vipLevel = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", profile.vipLevel!)).first();
    return vipLevel ? await withVipAssetUrls(ctx, vipLevel) : null;
  },
});

export const claimDailyVipReward = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile?.isVip || !profile.vipLevel) throw new Error("يجب أن تكون عضو VIP");
    const now = Date.now();
    const lastClaim = (profile as any).lastVipDailyClaim ?? 0;
    const msIn24h = 24 * 60 * 60 * 1000;
    if (now - lastClaim < msIn24h) {
      const rem = lastClaim + msIn24h - now;
      const h = Math.floor(rem / 3600000);
      const m = Math.floor((rem % 3600000) / 60000);
      throw new Error(`مرة واحدة كل 24 ساعة. المتبقي: ${h}س ${m}د`);
    }
    const vipLevel = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", profile.vipLevel!)).first();
    if (!vipLevel) throw new Error("مستوى VIP غير موجود");
    const reward = vipLevel.dailyCoinsReward ?? 0;
    await ctx.db.patch(profile._id, {
      goldCoins: (profile.goldCoins ?? 0) + reward,
      lastVipDailyClaim: now,
    });
    return { reward, newBalance: (profile.goldCoins ?? 0) + reward };
  },
});

export const toggleHideRoomPresence = mutation({
  args: { hide: v.boolean() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile) throw new Error("ملف شخصي غير موجود");
    if (!profile.isVip || !profile.vipLevel) throw new Error("هذه الميزة تتطلب VIP");
    const vipLevel = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", profile.vipLevel!)).first();
    if (!vipLevel?.canHideRoomPresence) throw new Error("مستواك لا يدعم هذه الميزة");
    await ctx.db.patch(profile._id, { hideRoomPresence: args.hide });
  },
});

export const togglePrivateProfile = mutation({
  args: { isPrivate: v.boolean() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db.query("profiles").withIndex("by_userId", (q) => q.eq("userId", userId)).first();
    if (!profile) throw new Error("ملف شخصي غير موجود");
    if (!profile.isVip || !profile.vipLevel) throw new Error("هذه الميزة تتطلب VIP");
    const vipLevel = await ctx.db.query("vipLevels").withIndex("by_level", (q) => q.eq("level", profile.vipLevel!)).first();
    if (!vipLevel?.canPrivateProfile) throw new Error("مستواك لا يدعم هذه الميزة");
    await ctx.db.patch(profile._id, { isPrivateProfile: args.isPrivate });
  },
});
