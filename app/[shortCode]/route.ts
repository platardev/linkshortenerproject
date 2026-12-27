import { NextResponse } from "next/server";

import { getLinkByShortCode } from "@/data/links";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ shortCode: string }> },
) {
  const { shortCode } = await params;
  const link = await getLinkByShortCode(shortCode);

  if (!link || !link.isActive) {
    return new NextResponse("Short link not found", { status: 404 });
  }

  let destination: URL;
  try {
    destination = new URL(link.originalUrl);
  } catch {
    return new NextResponse("Short link not found", { status: 404 });
  }

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    return new NextResponse("Short link not found", { status: 404 });
  }

  // 307 keeps the redirect temporary so browsers don't cache the target.
  return NextResponse.redirect(destination, 307);
}
