import type { DefaultTemplate } from "@/emails/defaults";
import { INDUSTRY_DEFAULTS, type IndustryConfig } from "@/lib/industry-defaults";

export type SupportedLocale = "nl" | "en";

const METAL_NL: DefaultTemplate[] = [
  {
    type: "QUOTE_FOLLOW_UP",
    name: "Opvolging offerte",
    subject: "Even terugkomen op mijn offerte: {{job_title}}",
    body: `Beste {{customer_name}},

Ik wil graag even terugkomen op de offerte voor {{job_title}}. Heeft u al de kans gehad om ernaar te kijken?

Als er vragen zijn over materiaal, doorlooptijd of prijs, laat het gerust weten. Dan stem ik de offerte af op uw wensen.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "CONFIRMATION",
    name: "Bevestiging opdracht",
    subject: "Bevestiging: {{job_title}}",
    body: `Beste {{customer_name}},

Bedankt voor uw opdracht. Hierbij bevestig ik dat wij aan de slag gaan met {{job_title}}.

Ik neem contact met u op over de planning. Zorg dat de werkplek op de afgesproken dag goed bereikbaar is. Wijzigt er iets aan uw kant, laat het mij dan weten.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "REVIEW_REQUEST",
    name: "Verzoek om review",
    subject: "Tevreden over {{job_title}}?",
    body: `Beste {{customer_name}},

Het werk aan {{job_title}} is afgerond. Ik hoop dat u tevreden bent met het resultaat.

Zou u een korte review willen achterlaten? Dat helpt andere klanten mij te vinden. Is er iets niet in orde, antwoord dan op deze e-mail, dan los ik het op.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "REACTIVATION",
    name: "Even contact",
    subject: "Nog iets te doen aan {{service_type}}?",
    body: `Beste {{customer_name}},

We hebben een tijd geleden samengewerkt aan {{service_type}}. Ik vroeg me af of alles nog goed is, of dat er nieuw werk of onderhoud aankomt.

Laat het gerust weten, dan plannen we iets in.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
];

const METAL_EN: DefaultTemplate[] = [
  {
    type: "QUOTE_FOLLOW_UP",
    name: "Quote follow-up",
    subject: "Following up on my quote: {{job_title}}",
    body: `Hi {{customer_name}},

I wanted to follow up on the quote for {{job_title}}. Have you had a chance to look at it?

If you have questions about materials, lead time or price, let me know and I will adjust the quote to your needs.

Best regards,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "CONFIRMATION",
    name: "Order confirmation",
    subject: "Confirmation: {{job_title}}",
    body: `Hi {{customer_name}},

Thank you for the order. This confirms we are going ahead with {{job_title}}.

I will be in touch about the schedule. Please make sure the work area is accessible on the agreed day. If anything changes on your side, just let me know.

Best regards,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "REVIEW_REQUEST",
    name: "Review request",
    subject: "Happy with {{job_title}}?",
    body: `Hi {{customer_name}},

The work on {{job_title}} is finished. I hope you are happy with the result.

Would you leave a short review? It helps other customers find me. If anything is not right, reply to this email and I will sort it out.

Best regards,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "REACTIVATION",
    name: "Check-in",
    subject: "Any more work on {{service_type}}?",
    body: `Hi {{customer_name}},

We worked together on {{service_type}} a while ago. I wanted to check that everything is still in good shape, or whether new work or maintenance is coming up.

Let me know and we will schedule something.

Best regards,
{{owner_name}}
{{company_name}}`,
  },
];

const GENERIC_NL: DefaultTemplate[] = [
  {
    type: "QUOTE_FOLLOW_UP",
    name: "Opvolging offerte",
    subject: "Even terugkomen op uw offerte",
    body: `Beste {{customer_name}},

Ik wil graag even terugkomen op de offerte voor {{job_title}}. Laat het weten als u vragen heeft of als u verder wilt gaan.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "CONFIRMATION",
    name: "Bevestiging",
    subject: "Bevestiging: {{job_title}}",
    body: `Beste {{customer_name}},

Bedankt voor uw opdracht. Hierbij bevestig ik {{job_title}}. Ik neem snel contact met u op over de vervolgstappen.

Wijzigt er iets aan uw kant, antwoord dan op deze e-mail.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "REVIEW_REQUEST",
    name: "Verzoek om review",
    subject: "Zou u een korte review willen achterlaten?",
    body: `Beste {{customer_name}},

Bedankt dat u voor {{job_title}} voor ons koos. Als u een minuut heeft, stellen we een korte review erg op prijs.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
  {
    type: "REACTIVATION",
    name: "Even contact",
    subject: "Nog iets waarmee ik kan helpen?",
    body: `Beste {{customer_name}},

Het is alweer even geleden dat we samenwerkten aan {{service_type}}. Ik vroeg me af of ik u ergens mee kan helpen.

Antwoord gerust op deze e-mail.

Met vriendelijke groet,
{{owner_name}}
{{company_name}}`,
  },
];

const EXTRA: Record<SupportedLocale, Record<string, IndustryConfig>> = {
  nl: {
    METAL: { quoteFollowUpDays: 3, reviewRequestDays: 2, templates: METAL_NL },
    INSTALLER: { quoteFollowUpDays: 3, reviewRequestDays: 2, templates: GENERIC_NL },
    REPAIR: { quoteFollowUpDays: 2, reviewRequestDays: 1, templates: GENERIC_NL },
    DETAILER: { quoteFollowUpDays: 2, reviewRequestDays: 1, templates: GENERIC_NL },
    SALON: { quoteFollowUpDays: 1, reviewRequestDays: 1, templates: GENERIC_NL },
    OTHER: { quoteFollowUpDays: 2, reviewRequestDays: 1, templates: GENERIC_NL },
  },
  en: {
    METAL: { quoteFollowUpDays: 3, reviewRequestDays: 2, templates: METAL_EN },
  },
};

export function getIndustryConfig(
  industry: string,
  locale: SupportedLocale
): IndustryConfig | undefined {
  return EXTRA[locale][industry] ?? INDUSTRY_DEFAULTS[industry];
}
