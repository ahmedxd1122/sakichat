// @ts-nocheck
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

function withR2Urls(level: any) {
  if (!level) return level;
  return {
    ...level,
    badgeUrl: level.badgeR2Url ?? level.badgeUrl,
    frameUrl: level.frameR2Url ?? level.frameUrl,
    chatBubbleUrl: level.chatBubbleR2Url ?? level.chatBubbleUrl,
    entryEffectUrl: level.entryEffectR2Url ?? level.entryEffectUrl,
    heartUrl: level.heartR2Url ?? level.heartUrl,
  };
}

export const getAristocracyLevel = query({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    const level = await ctx.db
      .query("aristocracyLevels")
      .withIndex("by_level", (q) => q.eq("level", args.level))
      .first();
    return withR2Urls(level);
  },
});

export const getAllAristocracyLevels = query({
  args: {},
  handler: async (ctx) => {
    const levels = await ctx.db.query("aristocracyLevels").order("asc").collect();
    return levels.map(withR2Urls);
  },
});

export const generateAristocracyUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();
    if (!profile?.isSuperAdmin) throw new Error("يجب أن تكون مشرفًا");
    return await ctx.storage.generateUploadUrl();
  },
});

export const upsertAristocracyLevel = mutation({
  args: {
    level: v.number(),
    name: v.string(),
    price30: v.optional(v.number()),
    price90: v.optional(v.number()),
    price365: v.optional(v.number()),
    dailyCoins: v.optional(v.number()),
    badgeStorageId: v.optional(v.id("_storage")),
    badgeR2Key: v.optional(v.string()),
    badgeR2Url: v.optional(v.string()),
    frameStorageId: v.optional(v.id("_storage")),
    frameR2Key: v.optional(v.string()),
    frameR2Url: v.optional(v.string()),
    chatBubbleStorageId: v.optional(v.id("_storage")),
    chatBubbleR2Key: v.optional(v.string()),
    chatBubbleR2Url: v.optional(v.string()),
    entryEffectStorageId: v.optional(v.id("_storage")),
    entryEffectR2Key: v.optional(v.string()),
    entryEffectR2Url: v.optional(v.string()),
    entryEffectType: v.optional(v.string()),
    heartStorageId: v.optional(v.id("_storage")),
    heartR2Key: v.optional(v.string()),
    heartR2Url: v.optional(v.string()),
    features: v.optional(v.array(v.object({ icon: v.string(), title: v.string(), desc: v.string() }))),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("غير مصرح");
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();
    if (!profile?.isSuperAdmin) throw new Error("يجب أن تكون مشرفًا");

    const existing = await ctx.db
      .query("aristocracyLevels")
      .withIndex("by_level", (q) => q.eq("level", args.level))
      .first();

    let badgeUrl = args.badgeR2Url ?? existing?.badgeR2Url ?? existing?.badgeUrl;
    let frameUrl = args.frameR2Url ?? existing?.frameR2Url ?? existing?.frameUrl;
    let chatBubbleUrl = args.chatBubbleR2Url ?? existing?.chatBubbleR2Url ?? existing?.chatBubbleUrl;
    let entryEffectUrl = args.entryEffectR2Url ?? existing?.entryEffectR2Url ?? existing?.entryEffectUrl;
    let heartUrl = args.heartR2Url ?? existing?.heartR2Url ?? existing?.heartUrl;

    if (!args.badgeR2Url && args.badgeStorageId) badgeUrl = (await ctx.storage.getUrl(args.badgeStorageId)) ?? undefined;
    if (!args.frameR2Url && args.frameStorageId) frameUrl = (await ctx.storage.getUrl(args.frameStorageId)) ?? undefined;
    if (!args.chatBubbleR2Url && args.chatBubbleStorageId) chatBubbleUrl = (await ctx.storage.getUrl(args.chatBubbleStorageId)) ?? undefined;
    if (!args.entryEffectR2Url && args.entryEffectStorageId) entryEffectUrl = (await ctx.storage.getUrl(args.entryEffectStorageId)) ?? undefined;
    if (!args.heartR2Url && args.heartStorageId) heartUrl = (await ctx.storage.getUrl(args.heartStorageId)) ?? undefined;

    const data = {
      level: args.level,
      name: args.name,
      price30: args.price30 ?? existing?.price30,
      price90: args.price90 ?? existing?.price90,
      price365: args.price365 ?? existing?.price365,
      dailyCoins: args.dailyCoins ?? existing?.dailyCoins,
      badgeStorageId: args.badgeStorageId ?? existing?.badgeStorageId,
      badgeUrl,
      badgeR2Key: args.badgeR2Key ?? existing?.badgeR2Key,
      badgeR2Url: args.badgeR2Url ?? existing?.badgeR2Url,
      frameStorageId: args.frameStorageId ?? existing?.frameStorageId,
      frameUrl,
      frameR2Key: args.frameR2Key ?? existing?.frameR2Key,
      frameR2Url: args.frameR2Url ?? existing?.frameR2Url,
      chatBubbleStorageId: args.chatBubbleStorageId ?? existing?.chatBubbleStorageId,
      chatBubbleUrl,
      chatBubbleR2Key: args.chatBubbleR2Key ?? existing?.chatBubbleR2Key,
      chatBubbleR2Url: args.chatBubbleR2Url ?? existing?.chatBubbleR2Url,
      entryEffectStorageId: args.entryEffectStorageId ?? existing?.entryEffectStorageId,
      entryEffectUrl,
      entryEffectR2Key: args.entryEffectR2Key ?? existing?.entryEffectR2Key,
      entryEffectR2Url: args.entryEffectR2Url ?? existing?.entryEffectR2Url,
      entryEffectType: args.entryEffectType ?? existing?.entryEffectType,
      heartStorageId: args.heartStorageId ?? existing?.heartStorageId,
      heartUrl,
      heartR2Key: args.heartR2Key ?? existing?.heartR2Key,
      heartR2Url: args.heartR2Url ?? existing?.heartR2Url,
      features: args.features ?? existing?.features,
      createdAt: existing?.createdAt ?? Date.now(),
    };

    if (existing) {
      await ctx.db.patch(existing._id, data);
    } else {
      await ctx.db.insert("aristocracyLevels", data);
    }
    return { success: true };
  },
});

export const getAristocracyConfigForUser = query({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    if (!args.level || args.level < 1) return null;
    const level = await ctx.db
      .query("aristocracyLevels")
      .withIndex("by_level", (q) => q.eq("level", args.level))
      .first();
    return withR2Urls(level);
  },
});

export const getAristocracyLevelName = query({
  args: { level: v.number() },
  handler: async (ctx, args) => {
    if (!args.level || args.level < 1) return null;
    const dbLevel = await ctx.db
      .query("aristocracyLevels")
      .withIndex("by_level", (q) => q.eq("level", args.level))
      .first();
    return dbLevel?.name ?? null;
  },
});
