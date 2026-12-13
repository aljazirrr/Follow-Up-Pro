"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { registerSchema } from "@/lib/validators";
import { getIndustryConfig } from "@/lib/industry-defaults-nl";
import { getLocale } from "@/lib/i18n";

type ActionResult = { ok: true } | { ok: false; error: string };

export async function registerUser(formData: FormData): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, error: parsed.error.errors[0]?.message ?? "Invalid input" };
  }
  const { email, password, ownerName } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { ok: false, error: "Email is already registered" };

  const locale = getLocale();
  const templates = getIndustryConfig("OTHER", locale)?.templates ?? [];

  const hashedPassword = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: {
      email,
      hashedPassword,
      ownerName,
      name: ownerName,
      locale,
      subscription: { create: { plan: "FREE" } },
      templates: {
        create: templates.map((t) => ({
          type: t.type,
          name: t.name,
          subject: t.subject,
          body: t.body,
          isDefault: true,
        })),
      },
    },
  });

  return { ok: true };
}
