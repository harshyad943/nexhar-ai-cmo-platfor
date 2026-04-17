import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';



// Auth tables for better-auth
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" })
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .$defaultFn(() => new Date())
    .notNull(),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: integer("access_token_expires_at", {
    mode: "timestamp",
  }),
  refreshTokenExpiresAt: integer("refresh_token_expires_at", {
    mode: "timestamp",
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => new Date(),
  ),
});

// Add onboarding_responses table
export const onboardingResponses = sqliteTable('onboarding_responses', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userType: text('user_type').notNull(),
  goals: text('goals', { mode: 'json' }).notNull(),
  goalsDescription: text('goals_description').notNull(),
  platforms: text('platforms', { mode: 'json' }).notNull(),
  contentStyle: text('content_style').notNull(),
  customStyle: text('custom_style'),
  teamSize: text('team_size'),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  companyName: text('company_name'),
  bookingDate: text('booking_date').notNull(),
  bookingTime: text('booking_time').notNull(),
  createdAt: text('created_at').notNull(),
});

// Add nexhar_leads table at the end
export const nexharLeads = sqliteTable('nexhar_leads', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  roleType: text('role_type').notNull(),
  companyName: text('company_name'),
  socialPlatforms: text('social_platforms', { mode: 'json' }).notNull(),
  socialPresence: text('social_presence').notNull(),
  audienceSize: text('audience_size').notNull(),
  contentStyle: text('content_style').notNull(),
  growthGoals: text('growth_goals', { mode: 'json' }).notNull(),
  engagementPriorities: text('engagement_priorities').notNull(),
  websiteUrl: text('website_url'),
  additionalRequirements: text('additional_requirements'),
  createdAt: text('created_at').notNull(),
});