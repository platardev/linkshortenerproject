import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const linksTable = pgTable(
  "links",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    // Clerk user ID; users are managed by Clerk, not stored locally
    userId: varchar({ length: 255 }).notNull(),
    // Random code or user-chosen alias used in the short URL
    shortCode: varchar({ length: 64 }).notNull().unique(),
    originalUrl: text().notNull(),
    isActive: boolean().notNull().default(true),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index("links_user_id_idx").on(table.userId)],
);

export const linkClicksTable = pgTable(
  "link_clicks",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    linkId: integer()
      .notNull()
      .references(() => linksTable.id, { onDelete: "cascade" }),
    clickedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    referrer: text(),
    userAgent: text(),
    // ISO 3166-1 alpha-2 country code
    country: varchar({ length: 2 }),
  },
  (table) => [
    index("link_clicks_link_id_clicked_at_idx").on(
      table.linkId,
      table.clickedAt,
    ),
  ],
);

export type Link = typeof linksTable.$inferSelect;
export type NewLink = typeof linksTable.$inferInsert;
export type LinkClick = typeof linkClicksTable.$inferSelect;
export type NewLinkClick = typeof linkClicksTable.$inferInsert;
