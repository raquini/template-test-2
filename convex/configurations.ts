import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const create = mutation({
  args: {
    convexUrl: v.optional(v.string()),
    convexDeployment: v.optional(v.string()),
    anthropicApiKey: v.optional(v.string()),
    githubToken: v.optional(v.string()),
    githubOwner: v.optional(v.string()),
    githubRepo: v.optional(v.string()),
    enableAiFeatures: v.optional(v.boolean()),
    enableGithubIntegration: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const existingConfig = await ctx.db
      .query('configurations')
      .first();

    if (existingConfig) {
      await ctx.db.patch(existingConfig._id, {
        ...args,
        updatedAt: Date.now(),
      });
      return existingConfig._id;
    }

    const configId = await ctx.db.insert('configurations', {
      ...args,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return configId;
  },
});

export const update = mutation({
  args: {
    id: v.id('configurations'),
    updates: v.object({
      convexUrl: v.optional(v.string()),
      convexDeployment: v.optional(v.string()),
      anthropicApiKey: v.optional(v.string()),
      githubToken: v.optional(v.string()),
      githubOwner: v.optional(v.string()),
      githubRepo: v.optional(v.string()),
      enableAiFeatures: v.optional(v.boolean()),
      enableGithubIntegration: v.optional(v.boolean()),
    }),
  },
  handler: async (ctx, args) => {
    const { id, updates } = args;
    
    await ctx.db.patch(id, {
      ...updates,
      updatedAt: Date.now(),
    });

    return id;
  },
});

export const getById = query({
  args: {
    id: v.id('configurations'),
  },
  handler: async (ctx, args) => {
    const config = await ctx.db.get(args.id);
    
    if (!config) {
      return null;
    }

    const { _id, _creationTime, ...configData } = config;
    return configData;
  },
});

export const getLatest = query({
  args: {},
  handler: async (ctx) => {
    const config = await ctx.db
      .query('configurations')
      .order('desc')
      .first();
    
    if (!config) {
      return null;
    }

    const { _id, _creationTime, ...configData } = config;
    return {
      ...configData,
      id: _id,
    };
  },
});

export const deleteConfiguration = mutation({
  args: {
    id: v.id('configurations'),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return { success: true };
  },
});