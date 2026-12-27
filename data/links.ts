import { and, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { linksTable } from "@/db/schema";

export type Link = typeof linksTable.$inferSelect;

export type LinkInput = {
  userId: string;
  shortCode: string;
  originalUrl: string;
};

type UpdateLinkInput = LinkInput & { id: number };

type ErrorLike = { code?: unknown; cause?: unknown };

// Postgres unique_violation, which may be wrapped in a driver error's `cause`.
function isUniqueViolation(error: unknown): boolean {
  let current: unknown = error;
  for (let depth = 0; depth < 3 && current; depth++) {
    if ((current as ErrorLike).code === "23505") return true;
    current = (current as ErrorLike).cause;
  }
  return false;
}

export async function getLinkByShortCode(
  shortCode: string,
): Promise<Link | null> {
  const [link] = await db
    .select()
    .from(linksTable)
    .where(eq(linksTable.shortCode, shortCode))
    .limit(1);

  return link ?? null;
}

export async function getLinksByUserId(userId: string): Promise<Link[]> {
  return db
    .select()
    .from(linksTable)
    .where(eq(linksTable.userId, userId))
    .orderBy(desc(linksTable.createdAt), desc(linksTable.id));
}

/** Resolves to `null` when the short code is already taken. */
export async function createLink(input: LinkInput): Promise<Link | null> {
  const [link] = await db
    .insert(linksTable)
    .values(input)
    .onConflictDoNothing({ target: linksTable.shortCode })
    .returning();
  return link ?? null;
}

export async function updateLink({
  id,
  userId,
  shortCode,
  originalUrl,
}: UpdateLinkInput): Promise<"updated" | "not_found" | "short_code_taken"> {
  try {
    const updated = await db
      .update(linksTable)
      .set({ shortCode, originalUrl, updatedAt: new Date() })
      .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
      .returning({ id: linksTable.id });
    return updated.length > 0 ? "updated" : "not_found";
  } catch (error) {
    if (isUniqueViolation(error)) return "short_code_taken";
    throw error;
  }
}

export async function deleteLink(id: number, userId: string): Promise<boolean> {
  const deleted = await db
    .delete(linksTable)
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
    .returning({ id: linksTable.id });
  return deleted.length > 0;
}
