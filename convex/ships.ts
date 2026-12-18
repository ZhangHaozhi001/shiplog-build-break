import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("ships").withIndex("by_at").order("desc").take(50),
});

export const add = mutation({
  args: { title: v.string(), detail: v.string() },
  handler: async (ctx, a) => {
    const title = a.title.trim().slice(0, 140);
    if (!title) throw new Error("Title is required");
    return ctx.db.insert("ships", {
      title,
      detail: a.detail.trim().slice(0, 2000),
      at: Date.now(),
      likes: 0,
    });
  },
});

export const like = mutation({
  args: { id: v.id("ships") },
  handler: async (ctx, a) => {
    const doc = await ctx.db.get(a.id);
    if (!doc) throw new Error("Ship not found");
    await ctx.db.patch(a.id, { likes: (doc.likes ?? 0) + 1 });
  },
});

export const remove = mutation({
  args: { id: v.id("ships") },
  handler: async (ctx, a) => {
    await ctx.db.delete(a.id);
  },
});
