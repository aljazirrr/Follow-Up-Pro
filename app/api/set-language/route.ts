import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const { locale } = await req.json();
  const valid = locale === "en" || locale === "nl";
  if (!valid) return NextResponse.json({ error: "Invalid locale" }, { status: 400 });

  // Persist the preference on the account so background jobs (automation,
  // emails) use the same language as the UI. Best effort: anonymous visitors
  // only get the cookie.
  try {
    const session = await auth();
    const userId = (session?.user as { id?: string } | undefined)?.id;
    if (userId) {
      await prisma.user.update({ where: { id: userId }, data: { locale } });
    }
  } catch {
    // ignore
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return res;
}
