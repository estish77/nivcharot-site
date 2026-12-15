import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

import { Eyebrow } from '@/components/ui'
import { DonateGiving } from '@/components/donate/DonateGiving'
import { TransparencyGrid } from '@/components/donate/TransparencyGrid'
import { donateHero, originalDonateHero, donationLinks as staticDonationLinks } from '@/content/donate'
import { getDonateContent, getSiteSettings } from '@/lib/cms'
import { isLocale, locales, t } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'
import styles from './donate.module.css'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) return {}
  const locale = rawLocale

  return pageMetadata({
    locale,
    path: '/donate',
    title: t(locale, { he: 'תרומה לנבחרות', en: 'Donate to Nivcharot' }),
    description: t(locale, donateHero.mission),
  })
}

export default async function DonatePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) {
    notFound()
  }
  const locale = rawLocale
  const [savedHero, siteSettings] = await Promise.all([getDonateContent(locale), getSiteSettings()])

  function heroText(field: keyof typeof originalDonateHero) {
    return savedHero[field] === originalDonateHero[field][locale]
      ? donateHero[field][locale]
      : savedHero[field]
  }

  return (
    <DonateGiving
      locale={locale}
      intro={
        <header className={`${styles.intro} lg:self-end`}>
          <Eyebrow className="mb-3">{heroText('eyebrow')}</Eyebrow>
          <h1 className="text-[clamp(30px,3.6vw,48px)] leading-[1.1] text-balance">{heroText('title')}</h1>
          <p className="mt-4 max-w-[620px] text-base font-semibold leading-relaxed lg:text-lg">
            {t(locale, donateHero.mission)}
          </p>
        </header>
      }
      activity={
        <div className="max-w-[620px] space-y-3 text-base leading-relaxed text-neutral-800 lg:self-start">
          <p className="font-bold text-accent-700">{t(locale, donateHero.leadership)}</p>
          <p>{heroText('body')}</p>
          <p>{t(locale, donateHero.podcast)}</p>
        </div>
      }
      donationLinks={{
        standingOrderUrl: siteSettings.donation.standingOrderUrl ?? staticDonationLinks.standingOrderUrl,
        cardUrl: siteSettings.donation.cardUrl ?? staticDonationLinks.cardUrl,
      }}
      receiptEmail={siteSettings.contactEmail}
    >
      <TransparencyGrid locale={locale} />
    </DonateGiving>
  )
}
