import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  ships: defineTable({
    title: v.string(),
    detail: v.string(),
    at: v.number(),
    likes: v.number(),
  }).index("by_at", ["at"]),
});
