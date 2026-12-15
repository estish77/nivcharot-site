/** Localized donation copy and fallbacks for the site settings. */

import type { Locale, Localized } from '@/lib/i18n'

/** Preset standing-order amounts in NIS, matching docs/Shop.dc.html's `amounts` state. */
export const donateAmounts = [18, 36, 54, 90, 180] as const
export type DonateAmount = (typeof donateAmounts)[number]

/**
 * One Morning ("מורנינג") standing-order checkout per preset amount
 * (2026-08-27, links supplied by the site owner).
 *
 * Until now every amount button led to the SAME checkout link — the 180 ₪
 * one — so the picker changed only the closing banner's headline while the
 * donor was always sent to a 180 ₪ form. Each amount now opens its own
 * pre-filled recurring form; all five were opened and confirmed to show
 * the matching sum and monthly wording before being added here.
 */
export const donateStandingOrderLinks: Record<DonateAmount, string> = {
  18: 'https://mrng.to/t96gJ11kNv',
  36: 'https://mrng.to/lmlRcB0Ewa',
  54: 'https://mrng.to/Mb3esFCGko',
  90: 'https://mrng.to/51fTXKzMi9',
  180: 'https://mrng.to/WJUIrZs6F9',
}

/**
 * The amount the page leads with — preselected on load and flagged with a
 * "מומלץ" badge (site owner's call, 2026-08-27). It is a suggestion, not a
 * restriction: every other amount stays one click away and equally usable.
 */
export const donatePreferredAmount: DonateAmount = 90

export const preferredAmountBadge: Localized = { he: 'מומלץ', en: 'Recommended' }

// The CMS may still contain the original seeded copy. Preserve any custom edits.
export const originalDonateHero = {
  eyebrow: { he: 'תומכים.ות בנבחרות', en: 'SUPPORT NIVCHAROT' },
  title: {
    he: 'השינוי הזה קורה בזכותך!',
    en: 'This change is happening thanks to you!',
  },
  body: {
    he: 'נבחרות פועלת מכספי תרומות. תמיכה חודשית קבועה היא מה שמאפשר לנו לתכנן קדימה: הכשרת מנהיגות, פעילות משפטית, לובי בכנסת ועבודת שטח בקהילה.',
    en: 'Nivcharot runs on donations. Steady monthly support is what lets us plan ahead: leadership training, legal action, lobbying in the Knesset and fieldwork in the community.',
  },
} as const

export const donateHero: {
  eyebrow: Localized
  title: Localized
  body: Localized
  leadership: Localized
  mission: Localized
  podcast: Localized
  taxNote: Localized
} = {
  eyebrow: { he: 'תרומה לנבחרות · תנועת נשים חרדיות', en: 'SUPPORT NIVCHAROT · A HAREDI WOMEN’S MOVEMENT' },
  title: {
    he: 'מי קובע איך נחיה כאן יחד?',
    en: 'Who gets to shape our shared future?',
  },
  mission: {
    he: 'אנחנו פועלות למען חברה שוויונית יותר, שבה גם מי שקולם כמעט לא נשמע שותפים לשיח ולהחלטות. כנשים חרדיות אנחנו מביאות מבט מבפנים לשאלות של זכויות, דת ומדינה שנוגעות לכולנו.',
    en: 'At Nivcharot, we work for a more equal society where people whose voices are rarely heard can shape public debate and decisions. As Haredi women, we bring firsthand experience to questions of rights, religion and state that affect us all.',
  },
  leadership: {
    he: 'לשם כך אנחנו בחזית המאמץ לבנות הנהגה חרדית אלטרנטיבית, משותפת ואחראית.',
    en: 'To make that possible, Nivcharot is at the forefront of building an alternative model of Haredi leadership that is shared and responsible.',
  },
  body: {
    he: 'בתרומתך אנחנו מכשירות מנהיגות בתוכנית ״הנבחרת״, מגישות לכנסת ניירות עמדה בנושאי רווחה ובריאות ופועלות בבתי המשפט למען ייצוג נשים במפלגות החרדיות.',
    en: 'Your gift supports leadership training through HaNivcheret, position papers on welfare and health submitted to the Knesset, and legal advocacy for women’s representation in Haredi political parties.',
  },
  podcast: {
    he: 'בפודקאסט ״חרדית מדוברת״ אסתי שושן מארחת קולות מתוך העולם החרדי ומחוצה לו לשיחות בגובה העיניים ובלי צנזורה על חינוך, אפליה ויחסי דת ומדינה.',
    en: 'On our podcast Haredit Meduberet, Esty Shushan invites people from within and outside the Haredi community to speak candidly about education, discrimination and the relationship between religion and state.',
  },
  taxNote: {
    he: 'כל תרומה מזכה בהחזר מס לפי סעיף 46.',
    en: 'Donations from Israel are tax-deductible under Section 46.',
  },
}

export const bankTitle: Localized = { he: 'העברה בנקאית', en: 'Bank transfer' }

/**
 * Mirrors `site-settings.donation` (SiteSettings.ts).
 *
 * `standingOrderUrl` is now the FALLBACK for the standing-order CTA: the
 * per-amount map above is what the amount picker actually links to, and
 * this dashboard-editable value is only used for an amount that has no
 * entry there (none today).
 */
export const donationLinks = {
  standingOrderUrl: 'https://mrng.to/WJUIrZs6F9',
  cardUrl: 'https://mrng.to/KPpOoC6rJ2',
} as const

/** Mirrors `site-settings.bank` (SiteSettings.ts). */
export const bankDetails: {
  bankName: Localized
  branch: string
  accountNumber: string
  accountHolder: Localized
  iban: string
  swift: string
  note: Localized
} = {
  bankName: { he: 'מזרחי טפחות (20)', en: 'Mizrahi Tefahot (20)' },
  branch: '550',
  accountNumber: '238975',
  accountHolder: { he: 'נבחרות (ע״ר) 580619120', en: 'Nivcharot (NGO) 580619120' },
  iban: 'IL32 0205 5000 0000 0238 975',
  swift: 'MIZBILIT',
  note: {
    he: 'אחרי ההעברה שלחו לנו מייל ונשלח קבלה.',
    en: "Email us after the transfer and we'll send a receipt.",
  },
}

export type TransparencyItem = {
  title: Localized
  body: Localized
  links?: { href: string; label: Localized }[]
}

export const transparencyEyebrow: Localized = { he: 'שקיפות', en: 'TRANSPARENCY' }
export const transparencyHeading: Localized = {
  he: 'נבחרות (ע״ר) 580619120',
  en: 'Nivcharot (NGO) 580619120',
}

export const transparencyItems: TransparencyItem[] = [
  {
    title: { he: 'סעיף 46', en: 'Section 46' },
    body: {
      he: 'לעמותה אישור לפי סעיף 46 לפקודת מס הכנסה. כל תרומה מזכה בהחזר מס.',
      en: 'We hold Section 46 status under the Israeli Income Tax Ordinance, so donations are tax-deductible.',
    },
  },
  {
    title: { he: 'ניהול תקין', en: 'Proper management' },
    body: {
      he: 'אישורי רשם העמותות לנבחרות לפי שנת תוקף.',
      en: 'Certificates issued to Nivcharot by the Registrar of Associations, by year of validity.',
    },
    links: [
      { href: '/assets/transparency/proper-management-2026.pdf', label: { he: 'אישור לשנת 2026 (PDF)', en: '2026 certificate (PDF, Hebrew)' } },
      { href: '/assets/transparency/proper-management-2027.pdf', label: { he: 'אישור לשנת 2027 (PDF)', en: '2027 certificate (PDF, Hebrew)' } },
    ],
  },
  {
    title: { he: 'ניהול ספרים', en: 'Bookkeeping' },
    body: {
      he: 'אישור ניהול ספרים ופטור מניכוי מס במקור.',
      en: 'Certified bookkeeping and an exemption from tax withholding at source.',
    },
  },
  {
    title: { he: 'דוחות', en: 'Reports' },
    body: {
      he: 'הדוחות הכספיים מוגשים לרשם העמותות ופתוחים לעיון הציבור.',
      en: 'Annual financial statements are filed with the Registrar and open to the public.',
    },
    links: [
      { href: 'https://www.guidestar.org.il/organization/580619120', label: { he: 'לכרטיס נבחרות בגיידסטאר', en: 'Nivcharot’s official GuideStar profile' } },
    ],
  },
]

export const givingText = {
  frequency: { he: 'איך תרצו לתרום?', en: 'How would you like to give?' },
  monthly: { he: 'תרומה חודשית', en: 'Monthly donation' },
  once: { he: 'תרומה חד־פעמית', en: 'One-time donation' },
  chooseAmountLabel: { he: 'סכום חודשי בשקלים', en: 'Monthly amount in NIS' },
  directLinkIntro: {
    he: 'לחצו על הסכום הרצוי כדי לפתוח את טופס התרומה המאובטח של מורנינג.',
    en: 'Select an amount to open its secure donation form on Morning.',
  } satisfies Localized,
  perMonth: { he: '₪ לחודש', en: 'NIS / month' } satisfies Localized,
  opensNewTab: { he: '(נפתח בלשונית חדשה)', en: '(opens in a new tab)' } satisfies Localized,
  monthlyNote: {
    he: 'הוראת קבע עוזרת לנו לתכנן את הפעילות מראש. אפשר לבטל בכל רגע.',
    en: 'A monthly standing order helps us plan ahead. You can cancel anytime.',
  },
  cardNote: {
    he: 'לתרומה חד־פעמית בכרטיס אשראי, בחרו את הסכום בטופס של מורנינג. אין התחייבות חודשית.',
    en: 'Choose your one-time gift amount on Morning’s credit card form. There is no monthly commitment.',
  },
  cardCta: { he: 'לתרומה חד־פעמית בכרטיס אשראי', en: 'Make a one-time card donation' },
  bankLink: { he: 'לפרטי העברה בנקאית', en: 'Bank transfer details' },
  receiptLabel: { he: 'לקבלת קבלה, כתבו לנו:', en: 'For a receipt, write to us:' },
  checkoutNote: {
    he: 'הטופס המאובטח של מורנינג ייפתח בלשונית חדשה. הקבלה תישלח אוטומטית למייל.',
    en: 'Morning’s secure form opens in a new tab. Your receipt will be emailed automatically.',
  },
} as const

export function monthlyCta(locale: Locale, amount: DonateAmount): string {
  return locale === 'he' ? `להוראת קבע של ${amount} ₪ בחודש` : `Set up a monthly gift of ${amount} NIS`
}
