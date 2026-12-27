"use server";

import { randomBytes } from "node:crypto";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createLink, deleteLink, updateLink } from "@/data/links";

export type LinkActionResult =
  | { success: true }
  | {
      success: false;
      error: string;
      fieldErrors?: { url?: string; slug?: string };
    };

const urlSchema = z
  .string()
  .trim()
  .max(2048, "URL is too long")
  .pipe(z.url({ protocol: /^https?$/, error: "Enter a valid http(s) URL" }));

const slugSchema = z
  .string()
  .trim()
  .regex(
    /^[A-Za-z0-9_-]{3,32}$/,
    "Use 3–32 letters, numbers, hyphens or underscores",
  );

const createLinkSchema = z.object({
  url: urlSchema,
  slug: z.union([z.literal(""), slugSchema]),
});

const updateLinkSchema = z.object({
  id: z.number().int().positive(),
  url: urlSchema,
  slug: slugSchema,
});

const deleteLinkSchema = z.object({
  id: z.number().int().positive(),
});

const SLUG_TAKEN = "This short link is already taken";
const NOT_FOUND = "Link not found";
const GENERATED_SLUG_ATTEMPTS = 5;

function validationFailure(error: z.ZodError): LinkActionResult {
  const fieldErrors: { url?: string; slug?: string } = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if ((field === "url" || field === "slug") && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }
  return { success: false, error: "Please fix the errors below", fieldErrors };
}

function generateSlug(): string {
  return randomBytes(6).toString("base64url").slice(0, 7);
}

export async function createLinkAction(input: {
  url: string;
  slug: string;
}): Promise<LinkActionResult> {
  const { userId } = await auth.protect();

  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) return validationFailure(parsed.error);
  const { url, slug } = parsed.data;

  if (slug) {
    const link = await createLink({ userId, originalUrl: url, shortCode: slug });
    if (!link) {
      return {
        success: false,
        error: SLUG_TAKEN,
        fieldErrors: { slug: SLUG_TAKEN },
      };
    }
  } else {
    let created = false;
    for (let i = 0; i < GENERATED_SLUG_ATTEMPTS && !created; i++) {
      const link = await createLink({
        userId,
        originalUrl: url,
        shortCode: generateSlug(),
      });
      created = link !== null;
    }
    if (!created) {
      return {
        success: false,
        error: "Could not generate a short link. Please try again.",
      };
    }
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateLinkAction(input: {
  id: number;
  url: string;
  slug: string;
}): Promise<LinkActionResult> {
  const { userId } = await auth.protect();

  const parsed = updateLinkSchema.safeParse(input);
  if (!parsed.success) return validationFailure(parsed.error);

  const { id, url, slug } = parsed.data;
  const result = await updateLink({
    id,
    userId,
    originalUrl: url,
    shortCode: slug,
  });
  if (result === "short_code_taken") {
    return {
      success: false,
      error: SLUG_TAKEN,
      fieldErrors: { slug: SLUG_TAKEN },
    };
  }
  if (result === "not_found") return { success: false, error: NOT_FOUND };

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteLinkAction(input: {
  id: number;
}): Promise<LinkActionResult> {
  const { userId } = await auth.protect();

  const parsed = deleteLinkSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: NOT_FOUND };

  const deleted = await deleteLink(parsed.data.id, userId);
  if (!deleted) return { success: false, error: NOT_FOUND };

  revalidatePath("/dashboard");
  return { success: true };
}
