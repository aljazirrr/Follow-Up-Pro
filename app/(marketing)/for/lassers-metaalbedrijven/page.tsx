import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Mail, Clock, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getLocale } from "@/lib/i18n";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://rebooker.io";

const COPY = {
  nl: {
    title: "Rebooker voor lasbedrijven en metaalbewerkers",
    description:
      "Nooit meer een offerte vergeten op te volgen. Rebooker stuurt herinneringen voor offertes, bevestigingen en reviews voor lasbedrijven, montagebedrijven en zzp'ers in de metaal.",
    hero: "Elke offerte krijgt een opvolging. Ook als u op de werkvloer staat.",
    sub: "Rebooker is een eenvoudig opvolgsysteem voor lasbedrijven, monteurs en zzp'ers in de metaal. U zet een offerte op 'verstuurd', wij herinneren u aan het opvolgen.",
    cta: "Gratis starten",
    pricing: "Bekijk prijzen",
    noCard: "Geen creditcard nodig. 20 contacten gratis.",
    problemsTitle: "Herkenbaar?",
    problems: [
      "U stuurt een offerte voor een lasklus en hoort daarna niets meer.",
      "Tijdens het werk vergeet u terug te bellen of te mailen.",
      "Offertes verdwijnen in uw mailbox of in een Excel-lijst.",
      "Tevreden klanten laten zelden uit zichzelf een review achter.",
    ],
    solutionsTitle: "Wat Rebooker doet",
    solutions: [
      "Offerte verstuurd? Na 3 dagen en daarna nog eens na 8 dagen krijgt u een herinnering.",
      "Opdracht binnen? Een bevestigingsmail staat meteen klaar.",
      "Werk afgerond? Een reviewverzoek volgt automatisch.",
      "Alles in het Nederlands, met sjablonen voor lasbedrijven.",
    ],
    features: [
      { title: "Offertes opvolgen", desc: "Twee herinneringen per offerte, zodat niets blijft liggen." },
      { title: "Klaar in een minuut", desc: "Contact en klus toevoegen kost een halve minuut." },
      { title: "Meer reviews", desc: "Een vriendelijk verzoek op het juiste moment." },
    ],
  },
  en: {
    title: "Rebooker for welding and metalworking businesses",
    description:
      "Never forget to follow up on a quote again. Rebooker sends reminders for quotes, confirmations and reviews for welding shops, fitters and metalworking freelancers.",
    hero: "Every quote gets a follow-up. Even when you are on the shop floor.",
    sub: "Rebooker is a simple follow-up system for welding shops, fitters and freelancers in metalwork. Mark a quote as sent and we remind you to follow up.",
    cta: "Start free",
    pricing: "View pricing",
    noCard: "No credit card needed. 20 contacts free.",
    problemsTitle: "Sound familiar?",
    problems: [
      "You send a quote for a welding job and never hear back.",
      "While working you forget to call or email the customer.",
      "Quotes get lost in your inbox or in a spreadsheet.",
      "Happy customers rarely leave a review on their own.",
    ],
    solutionsTitle: "What Rebooker does",
    solutions: [
      "Quote sent? You get a reminder after 3 days and again after 8 days.",
      "Job won? A confirmation email is ready right away.",
      "Work finished? A review request follows automatically.",
      "Templates made for welding and metalwork businesses.",
    ],
    features: [
      { title: "Follow up on quotes", desc: "Two reminders per quote so nothing slips." },
      { title: "Ready in a minute", desc: "Adding a contact and a job takes half a minute." },
      { title: "More reviews", desc: "A friendly request at the right moment." },
    ],
  },
} as const;

export function generateMetadata(): Metadata {
  const c = COPY[getLocale()];
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `${SITE_URL}/for/lassers-metaalbedrijven` },
    openGraph: {
      title: c.title,
      description: c.description,
      url: `${SITE_URL}/for/lassers-metaalbedrijven`,
    },
  };
}

export default function MetalworkersLanding() {
  const c = COPY[getLocale()];
  const icons = [Mail, Clock, Star];

  return (
    <div>
      <section className="border-b bg-gradient-to-b from-background to-muted/20">
        <div className="container py-16 text-center md:py-24">
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            {c.hero}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {c.sub}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className={buttonVariants({ size: "lg" })}>
              {c.cta}
            </Link>
            <Link
              href="/pricing"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {c.pricing}
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{c.noCard}</p>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{c.problemsTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {c.problems.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{c.solutionsTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {c.solutions.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="container py-16">
          <div className="grid gap-4 md:grid-cols-3">
            {c.features.map((f, i) => {
              const Icon = icons[i];
              return (
                <Card key={f.title}>
                  <CardContent className="pt-6">
                    <Icon className="h-5 w-5 text-primary" />
                    <h3 className="mt-3 font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href="/register" className={buttonVariants({ size: "lg" })}>
              {c.cta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
