'use client'

import { useState, type ReactNode } from 'react'

import { Button, HeartIcon, Section, cn } from '@/components/ui'
import { t, type Locale } from '@/lib/i18n'
import {
  bankDetails,
  bankTitle,
  donateAmounts,
  donateHero,
  donatePreferredAmount,
  donateStandingOrderLinks,
  givingText,
  monthlyCta,
  preferredAmountBadge,
  type DonateAmount,
} from '@/content/donate'

export type DonateGivingProps = {
  locale: Locale
  donationLinks: { standingOrderUrl: string; cardUrl: string }
  receiptEmail: string
  intro: ReactNode
  activity: ReactNode
  children: ReactNode
}

const choiceStyle =
  'relative flex cursor-pointer items-center justify-center border-2 px-1 text-center font-heading font-extrabold leading-tight has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-niv-slate'

export function DonateGiving({
  locale,
  donationLinks,
  receiptEmail,
  intro,
  activity,
  children,
}: DonateGivingProps) {
  const [frequency, setFrequency] = useState<'monthly' | 'once'>('monthly')
  const [selectedAmount, setSelectedAmount] = useState<DonateAmount>()
  const amount = selectedAmount ?? donatePreferredAmount
  const monthly = frequency === 'monthly'
  const href = monthly
    ? donateStandingOrderLinks[amount] ?? donationLinks.standingOrderUrl
    : donationLinks.cardUrl
  const cta = monthly ? monthlyCta(locale, amount) : t(locale, givingText.cardCta)

  return (
    <>
      <Section
        paddingInline="clamp(16px, 4vw, 32px)"
        innerClassName="grid items-center gap-5 lg:grid-cols-[5fr_7fr] lg:gap-x-12"
      >
        {intro}
        <div className="min-w-0 border-2 border-divider bg-tint-cream p-[clamp(12px,3vw,32px)] lg:row-span-2">
          <fieldset className="min-w-0">
            <legend className="mb-4 font-heading text-2xl font-extrabold">{t(locale, givingText.frequency)}</legend>
            <div className="grid grid-cols-2 gap-2">
              {(['monthly', 'once'] as const).map((key) => (
                <label
                  key={key}
                  className={cn(
                    choiceStyle,
                    'min-h-14 gap-2 py-2 text-base sm:text-lg',
                    frequency === key ? 'border-niv-slate bg-niv-slate text-white' : 'border-niv-slate bg-white hover:bg-bg',
                  )}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value={key}
                    checked={frequency === key}
                    onChange={() => setFrequency(key)}
                    className="size-4 shrink-0 accent-white"
                  />
                  {t(locale, givingText[key])}
                </label>
              ))}
            </div>
          </fieldset>

          {monthly && (
            <fieldset className="mt-5 min-w-0">
              <legend className="mb-2 font-bold">{t(locale, givingText.chooseAmountLabel)}</legend>
              <p className="mb-3 text-sm">{t(locale, givingText.directLinkIntro)}</p>
              <div className="grid grid-cols-5 gap-1 sm:gap-2">
                {donateAmounts.map((value) => (
                  <a
                    key={value}
                    href={donateStandingOrderLinks[value] ?? donationLinks.standingOrderUrl}
                    target="_blank"
                    rel="noopener"
                    aria-current={selectedAmount === value ? 'true' : undefined}
                    onClick={() => setSelectedAmount(value)}
                    className={cn(
                      choiceStyle,
                      'min-h-14 text-xl no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-niv-slate sm:min-h-16 sm:text-2xl',
                      amount === value
                        ? 'border-accent-700 bg-accent-700 text-white hover:text-white focus-visible:text-white'
                        : 'border-neutral-700 bg-white text-text hover:border-accent-700',
                    )}
                  >
                    {value}
                    <span className="sr-only"> {t(locale, givingText.perMonth)} {t(locale, givingText.opensNewTab)}</span>
                    <span aria-hidden="true" className="absolute top-0 end-1 text-xs">↗</span>
                    {value === donatePreferredAmount && (
                      <span className="absolute top-full mt-1 flex items-center gap-1 text-xs text-accent-700">
                        <HeartIcon size={12} className="max-[370px]:hidden" />
                        {t(locale, preferredAmountBadge)}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </fieldset>
          )}

          <p className={cn('text-base leading-relaxed', monthly ? 'mt-8' : 'mt-5')}>
            {t(locale, monthly ? givingText.monthlyNote : givingText.cardNote)}
          </p>
          <div aria-live="polite" aria-atomic="true" className="mt-4">
            <Button
              href={href}
              target="_blank"
              rel="noopener"
              size="lg"
              className="w-full text-center"
              aria-describedby="checkout-note"
            >
              {cta}
            </Button>
          </div>
          <noscript>
            <a href={donationLinks.cardUrl} target="_blank" rel="noopener" className="block py-3 font-bold underline">
              {t(locale, givingText.cardCta)}
            </a>
          </noscript>
          <p id="checkout-note" className="mt-3 text-sm leading-relaxed text-neutral-800">
            {t(locale, givingText.checkoutNote)}
          </p>
          <p className="mt-1 text-sm font-bold">{t(locale, donateHero.taxNote)}</p>
          <a
            href="#bank-transfer"
            className="mt-3 inline-block py-2.5 font-bold underline underline-offset-4 focus-visible:outline-2"
          >
            {t(locale, givingText.bankLink)}
          </a>
        </div>
        {activity}
      </Section>

      <Section
        id="bank-transfer"
        className="scroll-mt-32"
        borderBlockStart
        paddingInline="clamp(16px, 4vw, 32px)"
        innerClassName="grid gap-5 md:grid-cols-[5fr_7fr] md:gap-12"
      >
        <h2 className="text-3xl">{t(locale, bankTitle)}</h2>
        <div className="min-w-0">
          <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-[18px] gap-y-0 text-[14.5px] leading-[1.6]">
            {[
              [t(locale, { he: 'בנק', en: 'Bank' }), t(locale, bankDetails.bankName)],
              [t(locale, { he: 'סניף', en: 'Branch' }), bankDetails.branch],
              [t(locale, { he: 'חשבון', en: 'Account' }), bankDetails.accountNumber],
              [t(locale, { he: 'על שם', en: 'Name' }), t(locale, bankDetails.accountHolder)],
              ['IBAN', bankDetails.iban],
              ['SWIFT', bankDetails.swift],
            ].map(([label, value], i, all) => (
              <div key={label} className="contents">
                <dt
                  className={cn(
                    'py-[7px] font-heading text-[12.5px] font-extrabold tracking-[0.04em] text-neutral-700',
                    i !== all.length - 1 && 'border-b-2 border-divider',
                  )}
                >
                  {label}
                </dt>
                <dd
                  className={cn(
                    'm-0 py-[7px] tabular-nums [overflow-wrap:anywhere]',
                    i !== all.length - 1 && 'border-b-2 border-divider',
                  )}
                >
                  <bdi>{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 [overflow-wrap:anywhere]">
            <p className="m-0 text-sm leading-[1.6] text-neutral-700">{t(locale, bankDetails.note)}</p>
            <p className="m-0 mt-1.5 text-sm leading-[1.6] text-neutral-700">
              {t(locale, givingText.receiptLabel)}{' '}
              <a
                href={`mailto:${receiptEmail}`}
                dir="ltr"
                className="font-heading font-extrabold text-accent-700 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {receiptEmail}
              </a>
            </p>
          </div>
        </div>
      </Section>

      {children}

      <Section tint="accent" innerClassName="flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl text-white">
          <h2 className="mb-2 text-3xl text-white">{t(locale, givingText[frequency])}</h2>
          <p id="closing-note" className="text-base">{t(locale, givingText.checkoutNote)}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener"
          aria-describedby="closing-note"
          className="bg-white px-6 py-4 text-center font-heading font-extrabold text-accent-700 hover:bg-niv-slate hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {cta}
        </a>
      </Section>
    </>
  )
}
