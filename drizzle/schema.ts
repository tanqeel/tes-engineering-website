import {
  boolean,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const publicationStates = [
  "internal",
  "selected",
  "derived",
  "review-ready",
  "published",
  "withdrawn",
] as const;

export const assetTypes = [
  "image",
  "drawing",
  "diagram",
  "document-poster",
  "model-poster",
] as const;

export const evidenceRoles = [
  "hero",
  "gallery",
  "comparison",
  "process",
  "supporting",
] as const;

export const modelStates = [
  "internal",
  "selected",
  "derived",
  "review-ready",
  "published",
  "withdrawn",
] as const;

export const quoteStatuses = [
  "new",
  "reviewed",
  "contacted",
  "archived",
] as const;

/**
 * TES service taxonomy. Claims are kept as editorial copy; project evidence is
 * linked independently through `projectServices` and `projectEvidence`.
 */
export const services = mysqlTable(
  "services",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 128 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    summary: text("summary").notNull(),
    position: int("position").notNull().default(0),
    publicationStatus: mysqlEnum("publicationStatus", publicationStates)
      .notNull()
      .default("published"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => [uniqueIndex("services_slug_unique").on(table.slug)]
);

/**
 * A public-facing project record. Private source paths are retained for
 * provenance only and are never returned by public catalogue procedures.
 */
export const projects = mysqlTable(
  "projects",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 160 }).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    market: varchar("market", { length: 96 }).notNull(),
    projectType: varchar("projectType", { length: 160 }),
    archiveRoot: varchar("archiveRoot", { length: 512 }).notNull(),
    sourceProjectReference: varchar("sourceProjectReference", {
      length: 768,
    }).notNull(),
    evidenceSummary: text("evidenceSummary").notNull(),
    webReadinessScore: int("webReadinessScore"),
    featuredRank: int("featuredRank"),
    publicationStatus: mysqlEnum("publicationStatus", publicationStates)
      .notNull()
      .default("selected"),
    isFeatured: boolean("isFeatured").notNull().default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => [
    uniqueIndex("projects_slug_unique").on(table.slug),
    uniqueIndex("projects_source_project_reference_unique").on(
      table.sourceProjectReference
    ),
    index("projects_publication_featured_idx").on(
      table.publicationStatus,
      table.isFeatured,
      table.featuredRank
    ),
  ]
);

export const projectServices = mysqlTable(
  "projectServices",
  {
    id: int("id").autoincrement().primaryKey(),
    projectId: int("projectId")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    serviceId: int("serviceId")
      .notNull()
      .references(() => services.id, { onDelete: "cascade" }),
    position: int("position").notNull().default(0),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => [
    uniqueIndex("project_services_unique").on(table.projectId, table.serviceId),
    index("project_services_service_idx").on(table.serviceId, table.position),
  ]
);

/**
 * Metadata for a generated, cropped, redacted, or optimized public derivative.
 * No binary bytes or raw DWG/DXF/IFC/PDF source is stored or published here.
 */
export const evidenceAssets = mysqlTable(
  "evidenceAssets",
  {
    id: int("id").autoincrement().primaryKey(),
    projectId: int("projectId")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    archiveRoot: varchar("archiveRoot", { length: 512 }).notNull(),
    sourceFilename: varchar("sourceFilename", { length: 512 }).notNull(),
    sourceFormat: varchar("sourceFormat", { length: 32 }).notNull(),
    derivativeFilename: varchar("derivativeFilename", {
      length: 512,
    }).notNull(),
    derivativeType: varchar("derivativeType", { length: 96 }).notNull(),
    assetType: mysqlEnum("assetType", assetTypes).notNull(),
    storageUrl: varchar("storageUrl", { length: 1024 }).notNull(),
    mimeType: varchar("mimeType", { length: 128 }).notNull(),
    width: int("width"),
    height: int("height"),
    caption: text("caption").notNull(),
    altText: text("altText").notNull(),
    intendedPageUse: varchar("intendedPageUse", { length: 160 }).notNull(),
    redactionNotes: text("redactionNotes").notNull(),
    publicationStatus: mysqlEnum("publicationStatus", publicationStates)
      .notNull()
      .default("derived"),
    redactionReviewed: boolean("redactionReviewed").notNull().default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => [
    uniqueIndex("evidence_assets_storage_url_unique").on(table.storageUrl),
    index("evidence_assets_project_publication_idx").on(
      table.projectId,
      table.publicationStatus
    ),
  ]
);

/** Presentation placement decoupled from asset provenance so one derivative can support multiple contexts. */
export const projectEvidence = mysqlTable(
  "projectEvidence",
  {
    id: int("id").autoincrement().primaryKey(),
    projectId: int("projectId")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    evidenceAssetId: int("evidenceAssetId")
      .notNull()
      .references(() => evidenceAssets.id, { onDelete: "cascade" }),
    evidenceRole: mysqlEnum("evidenceRole", evidenceRoles)
      .notNull()
      .default("supporting"),
    position: int("position").notNull().default(0),
    isFeatured: boolean("isFeatured").notNull().default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => [
    uniqueIndex("project_evidence_unique").on(
      table.projectId,
      table.evidenceAssetId,
      table.evidenceRole
    ),
    index("project_evidence_project_position_idx").on(
      table.projectId,
      table.position
    ),
  ]
);

/**
 * Model registry for future optimized GLB/GLTF derivatives. IFC source files
 * remain internal and no source-model URL is represented in this table.
 */
export const modelAssets = mysqlTable(
  "modelAssets",
  {
    id: int("id").autoincrement().primaryKey(),
    projectId: int("projectId")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    sourceArchiveReference: varchar("sourceArchiveReference", {
      length: 512,
    }).notNull(),
    derivativeFormat: varchar("derivativeFormat", { length: 16 }),
    storageUrl: varchar("storageUrl", { length: 1024 }),
    posterEvidenceAssetId: int("posterEvidenceAssetId").references(
      () => evidenceAssets.id,
      { onDelete: "set null" }
    ),
    componentCount: int("componentCount"),
    performanceBudgetKb: int("performanceBudgetKb"),
    publicationStatus: mysqlEnum("publicationStatus", modelStates)
      .notNull()
      .default("internal"),
    fallbackReady: boolean("fallbackReady").notNull().default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => [
    index("model_assets_project_publication_idx").on(
      table.projectId,
      table.publicationStatus
    ),
  ]
);

/**
 * Private commercial enquiry data. Public read procedures must never expose
 * these records, and any uploaded bytes are stored outside the database.
 */
export const quoteRequests = mysqlTable(
  "quoteRequests",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 160 }).notNull(),
    company: varchar("company", { length: 255 }),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 64 }),
    country: varchar("country", { length: 96 }),
    projectType: varchar("projectType", { length: 160 }).notNull(),
    requestedService: varchar("requestedService", { length: 160 }).notNull(),
    projectScope: text("projectScope").notNull(),
    projectSize: varchar("projectSize", { length: 160 }),
    timeline: varchar("timeline", { length: 160 }),
    notes: text("notes"),
    privacyPolicyVersion: varchar("privacyPolicyVersion", {
      length: 32,
    }).notNull(),
    status: mysqlEnum("status", quoteStatuses).notNull().default("new"),
    submittedAt: timestamp("submittedAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => [
    index("quote_requests_status_submitted_idx").on(
      table.status,
      table.submittedAt
    ),
  ]
);

export const quoteAttachments = mysqlTable(
  "quoteAttachments",
  {
    id: int("id").autoincrement().primaryKey(),
    quoteRequestId: int("quoteRequestId")
      .notNull()
      .references(() => quoteRequests.id, { onDelete: "cascade" }),
    storageKey: varchar("storageKey", { length: 1024 }).notNull(),
    originalFilename: varchar("originalFilename", { length: 512 }).notNull(),
    mimeType: varchar("mimeType", { length: 128 }).notNull(),
    byteSize: int("byteSize").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => [index("quote_attachments_quote_idx").on(table.quoteRequestId)]
);

export const consentRecords = mysqlTable(
  "consentRecords",
  {
    id: int("id").autoincrement().primaryKey(),
    quoteRequestId: int("quoteRequestId").references(() => quoteRequests.id, {
      onDelete: "set null",
    }),
    consentType: varchar("consentType", { length: 96 }).notNull(),
    policyVersion: varchar("policyVersion", { length: 32 }).notNull(),
    granted: boolean("granted").notNull(),
    recordedAt: timestamp("recordedAt").defaultNow().notNull(),
  },
  table => [
    index("consent_records_quote_idx").on(
      table.quoteRequestId,
      table.recordedAt
    ),
  ]
);

export type Service = typeof services.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type EvidenceAsset = typeof evidenceAssets.$inferSelect;
export type ProjectEvidence = typeof projectEvidence.$inferSelect;
export type ModelAsset = typeof modelAssets.$inferSelect;
export type QuoteRequest = typeof quoteRequests.$inferSelect;
export type QuoteAttachment = typeof quoteAttachments.$inferSelect;
export type ConsentRecord = typeof consentRecords.$inferSelect;
