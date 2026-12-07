"use client";

import {
  ArrowRightIcon,
  CalendarCheck2Icon,
  CompassIcon,
  MailCheckIcon,
  TrendingDownIcon,
  WalletIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LocaleToggle, useLocale } from "./i18n";
import { CartoonAirplane, SkyHeroBackdrop } from "./sky-scene";

const PILLAR_ICONS = [TrendingDownIcon, CompassIcon, WalletIcon, MailCheckIcon] as const;

export function AeroHome() {
  const router = useRouter();
  const { t } = useLocale();
  const [query, setQuery] = useState("");

  const launchPrompt = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) {
      router.push("/s");
      return;
    }
    router.push(`/s?prompt=${encodeURIComponent(trimmed)}`);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    launchPrompt(query);
  };

  return (
    <div className="min-h-dvh bg-[#0B0E14] text-[#F8FAFC]">
      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-30 border-b border-[#1E2633] bg-[#0B0E14]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            className="font-display text-2xl font-bold tracking-[-0.02em] text-white uppercase"
            href="/"
          >
            AeroEve
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-sm text-[#94A3B8] md:flex"
          >
            <a className="transition-colors hover:text-white" href="#routes">
              {t.nav.routes}
            </a>
            <a className="transition-colors hover:text-white" href="#how-it-works">
              {t.nav.howItWorks}
            </a>
            <Link className="transition-colors hover:text-white" href="/s">
              {t.nav.planner}
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <LocaleToggle />
            <Link
              className="inline-flex h-8 items-center border border-white bg-white px-3.5 text-xs font-semibold tracking-[0.04em] text-[#0B0E14] uppercase transition-colors hover:bg-transparent hover:text-white"
              href="/s"
            >
              {t.nav.startPlanning}
            </Link>
          </div>
        </div>
      </header>

      {/* Vibrant Sky-Blue Illustrated Hero */}
      <section className="relative overflow-hidden border-b-2 border-[#0B0E14]">
        <SkyHeroBackdrop />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-28">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block border-2 border-[#0B0E14] bg-[#FFFDF7] px-3 py-1 font-mono text-xs font-semibold tracking-[0.08em] text-[#0B0E14] uppercase">
              {t.home.eyebrow}
            </p>

            <h1 className="font-display text-5xl leading-[0.95] font-bold tracking-[-0.02em] text-[#0B0E14] uppercase sm:text-7xl lg:text-[84px]">
              {t.home.heroLine1}
              <br />
              <span className="mt-1 inline-block bg-[#0B0E14] px-3 py-1 text-white">
                {t.home.heroLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-xl border-l-4 border-[#009BFF] bg-[#0B0E14]/90 px-4 py-3 text-base leading-relaxed font-medium text-[#E2E8F0] sm:text-lg">
              {t.home.heroDesc}
            </p>

            {/* Mobile airplane preview */}
            <div className="animate-plane-cruise my-6 w-48 md:hidden">
              <CartoonAirplane className="w-full" />
            </div>

            {/* Dark Boarding-Pass Prompt Bar */}
            <form
              className="mt-8 border-2 border-[#0B0E14] bg-[#0B0E14] shadow-[6px_6px_0px_rgba(11,14,20,0.45)]"
              onSubmit={handleSubmit}
            >
              <div className="flex items-center justify-between border-b border-[#232C3B] bg-[#111620] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#94A3B8] uppercase">
                <span>{t.home.formHeaderLeft}</span>
                <span className="hidden text-[#38BDF8] sm:inline">{t.home.formHeaderRight}</span>
              </div>
              <div className="flex flex-col sm:flex-row">
                <input
                  aria-label={t.home.formPlaceholder}
                  className="h-14 flex-1 bg-[#0B0E14] px-4 text-base text-white placeholder:text-[#64748B] focus:outline-none"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.home.formPlaceholder}
                  type="text"
                  value={query}
                />
                <button
                  className="inline-flex h-14 shrink-0 cursor-pointer items-center justify-center gap-2 border-t border-[#232C3B] bg-[#009BFF] px-7 font-mono text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#007FD4] sm:border-t-0 sm:border-l sm:border-[#232C3B]"
                  type="submit"
                >
                  {t.home.takeOff}
                  <ArrowRightIcon className="size-4" />
                </button>
              </div>
            </form>

            {/* Quick Launch Chips */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {t.home.quickLaunches.map((item) => (
                <button
                  className="group flex cursor-pointer flex-col items-start border-2 border-[#0B0E14] bg-[#0B0E14]/92 p-3 text-left text-white transition-colors hover:bg-[#162030]"
                  key={item.code}
                  onClick={() => launchPrompt(item.prompt)}
                  type="button"
                >
                  <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
                    {item.code}
                  </span>
                  <span className="mt-1 text-sm font-medium text-[#F8FAFC]">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 1: Deep Carbon — Live Flight Radar Preview */}
      <section className="cv-auto border-b border-[#232C3B] bg-[#0B0E14]" id="routes">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#232C3B] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
                {t.home.routesEyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.01em] uppercase sm:text-5xl">
                {t.home.routesTitle}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94A3B8]">{t.home.routesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.home.featuredRoutes.map((route) => (
              <div
                className="flex flex-col justify-between border border-[#232C3B] bg-[#111620] p-6 transition-colors hover:border-[#38BDF8]"
                key={route.index}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#94A3B8] uppercase">
                      {route.index}
                    </span>
                    <span
                      className={
                        route.badgeTone === "deal"
                          ? "border border-[#10B981]/50 bg-[#10B981]/12 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#34D399] uppercase"
                          : "border border-[#38BDF8]/50 bg-[#009BFF]/12 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#7DD3FC] uppercase"
                      }
                    >
                      {route.badge}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between border-b border-[#232C3B] pb-4">
                    <div>
                      <div className="font-display text-4xl font-bold tracking-tight text-white">
                        {route.origin} <span className="text-[#38BDF8]">→</span> {route.destination}
                      </div>
                      <p className="mt-1 text-sm text-[#94A3B8]">
                        {route.city} · <span className="font-mono text-xs">{route.dates}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-2xl font-bold text-white tabular-nums">
                        {route.price}
                      </p>
                      <p className="font-mono text-xs text-[#64748B] line-through tabular-nums">
                        avg {route.avg}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 font-mono text-xs text-[#94A3B8]">{route.detail}</p>
                </div>

                <button
                  className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-between border border-[#2E3A4D] bg-[#0B0E14] px-4 font-mono text-xs font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:border-[#009BFF] hover:bg-[#009BFF]"
                  onClick={() => launchPrompt(route.prompt)}
                  type="button"
                >
                  <span>{t.home.analyzeCta}</span>
                  <ArrowRightIcon className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Elevated Dark Slate — 4-Column Architectural Specs */}
      <section className="cv-auto border-b border-[#232C3B] bg-[#111620]" id="how-it-works">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-10">
            <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
              {t.home.archEyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.01em] uppercase sm:text-5xl">
              {t.home.archTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[#232C3B] sm:grid-cols-2 lg:grid-cols-4">
            {t.home.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? TrendingDownIcon;
              return (
                <div
                  className="border-r border-b border-[#232C3B] bg-[#0B0E14] p-6"
                  key={pillar.index}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
                      {pillar.index}
                    </span>
                    <Icon className="size-4 text-[#F8FAFC]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Final High-Contrast CTA Strip */}
      <footer className="bg-[#080B10] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
              {t.home.footerEyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
              {t.home.footerTitle}
            </h2>
          </div>
          <Link
            className="inline-flex h-12 items-center gap-2 bg-[#009BFF] px-6 font-mono text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#007FD4]"
            href="/s"
          >
            <CalendarCheck2Icon className="size-4" />
            {t.home.footerCta}
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
