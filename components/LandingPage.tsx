"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/site-config";
import { translations, type Lang, type ServiceItem } from "@/lib/translations";
import { BrandLogo } from "./BrandLogo";
import { PocketPosDemo } from "./PocketPosDemo";
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  CloseIcon,
  LayersIcon,
  LinkedInIcon,
  MenuIcon,
  MoonIcon,
  RocketIcon,
  ServerIcon,
  SmartphoneIcon,
  SunIcon,
  TelegramIcon,
  WifiOffIcon,
} from "./Icons";

function ServiceIcon({ id }: { id: ServiceItem["id"] }) {
  const cls = "h-5 w-5 text-emerald-600 dark:text-emerald-400";
  switch (id) {
    case "apps":
      return <SmartphoneIcon className={cls} />;
    case "mvp":
      return <RocketIcon className={cls} />;
    case "architecture":
      return <ServerIcon className={cls} />;
    case "pos":
      return <LayersIcon className={cls} />;
  }
}

const PE_EVENT = "pe-preference-change";

function subscribePreference(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(PE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PE_EVENT, callback);
  };
}

function getLangSnapshot(): Lang {
  try {
    const saved = localStorage.getItem("pe-lang");
    return saved === "km" ? "km" : "en";
  } catch {
    return "en";
  }
}

function getThemeSnapshot(): boolean {
  try {
    return localStorage.getItem("pe-theme") === "dark";
  } catch {
    return false;
  }
}

export function LandingPage() {
  const lang = useSyncExternalStore<Lang>(subscribePreference, getLangSnapshot, () => "en");
  const isDark = useSyncExternalStore(subscribePreference, getThemeSnapshot, () => false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("dark", isDark);
  }, [lang, isDark]);

  const toggleLanguage = () => {
    const next: Lang = lang === "km" ? "en" : "km";
    try {
      localStorage.setItem("pe-lang", next);
      window.dispatchEvent(new Event(PE_EVENT));
    } catch {
      document.documentElement.lang = next;
    }
  };

  const toggleTheme = () => {
    const next = !isDark;
    try {
      localStorage.setItem("pe-theme", next ? "dark" : "light");
      window.dispatchEvent(new Event(PE_EVENT));
    } catch {
      document.documentElement.classList.toggle("dark", next);
    }
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16 text-[#0F172A] sm:pb-0 dark:bg-[#0B1120] dark:text-[#F8FAFC]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BrandLogo className="h-8 w-8 shrink-0" />
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                {lang === "km" ? siteConfig.brandKm : siteConfig.brandEn}
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {lang === "km" ? siteConfig.brandEn : siteConfig.brandKm}
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
            <a href="#product" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.product}
            </a>
            <a href="#services" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.services}
            </a>
            <a href="#about" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.about}
            </a>
            <a href="#contact" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.contact}
            </a>
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.a11y.toggleLang}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:text-emerald-400"
            >
              <span className={lang === "km" ? "text-emerald-600 dark:text-emerald-400" : "opacity-60"}>
                ខ្មែរ
              </span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className={lang === "en" ? "text-emerald-600 dark:text-emerald-400" : "opacity-60"}>
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.a11y.toggleTheme}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:text-emerald-400"
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>

            <a
              href={siteConfig.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#047857] sm:inline-flex"
            >
              <TelegramIcon className="h-3.5 w-3.5" />
              {t.nav.ctaTelegram}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {mobileMenuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0F172A] md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
              <a
                href="#product"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {t.nav.product}
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {t.nav.services}
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {t.nav.about}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {t.nav.contact}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* Two-Path Conversion Hero */}
        <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
          <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 -z-10 flex justify-center overflow-hidden"
          >
            <div className="h-[380px] w-[820px] rounded-full bg-emerald-500/12 blur-3xl dark:bg-emerald-500/15" />
          </div>

          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm dark:border-emerald-900/70 dark:bg-slate-900/90 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.hero.eyebrow}
              </div>

              <h1 className="text-3xl font-bold leading-[1.3] tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.2]">
                {t.hero.titleLine1}
                <span className="text-[#059669] dark:text-emerald-400">
                  {t.hero.titleHighlight}
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {t.hero.subtitle}
              </p>
            </div>

            {/* Instant Self-Selection Path Cards */}
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="#product"
                className="group flex flex-col justify-between rounded-2xl border-2 border-[#059669] bg-white p-6 shadow-md shadow-emerald-900/5 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-emerald-600 dark:bg-[#111827] dark:shadow-none"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                    <WifiOffIcon className="h-3 w-3" />
                    {t.hero.paths.pos.tag}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.paths.pos.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.hero.paths.pos.desc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#059669] dark:text-emerald-400">
                  {t.hero.paths.pos.action}
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              <a
                href="#services"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-600"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <RocketIcon className="h-3 w-3" />
                    {t.hero.paths.hire.tag}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.paths.hire.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.hero.paths.hire.desc}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  {t.hero.paths.hire.action}
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </div>

            {/* Proof Strip */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
              {t.hero.proofLine.map((item) => (
                <div key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-4 w-4 text-[#059669] dark:text-emerald-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flagship Product: Pocket POS + Interactive Offline Simulator */}
        <section id="product" className="scroll-mt-16 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111827]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Copy Column */}
                <div className="p-7 sm:p-10 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      {t.product.eyebrow}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/60 dark:text-amber-300">
                      {t.product.statusBadge}
                    </span>
                  </div>

                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    {t.product.title}
                  </h2>

                  {/* Pain -> Relief Callout */}
                  <div className="mt-5 space-y-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      {t.product.painLine}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                      {t.product.solutionLine}
                    </p>
                  </div>

                  {/* Platforms */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {t.product.platforms.map((platform) => (
                      <div
                        key={platform.name}
                        className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {platform.name}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            {platform.badge}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {platform.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="mt-6 space-y-2">
                    {t.product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm"
                      >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={siteConfig.links.pocketPos}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#047857]"
                    >
                      {t.product.primaryCta}
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={siteConfig.links.telegramPos}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-600 dark:hover:text-emerald-400"
                    >
                      <TelegramIcon className="h-4 w-4 text-[#059669] dark:text-emerald-400" />
                      {t.product.secondaryCta}
                    </a>
                  </div>
                </div>

                {/* Live Interactive Demo Column */}
                <div className="flex items-center justify-center border-t border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:p-10 lg:col-span-6 lg:border-l lg:border-t-0">
                  <PocketPosDemo demo={t.product.demo} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="scroll-mt-16 border-y border-slate-200/70 bg-white/60 py-20 dark:border-slate-800/70 dark:bg-[#0F172A]/40 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {t.services.eyebrow}
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {t.services.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {t.services.subtitle}
              </p>
            </div>

            {/* Why Work With Me Strip */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {t.services.advantages.map((adv) => (
                <div
                  key={adv.title}
                  className="rounded-2xl border border-emerald-200/70 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30"
                >
                  <div className="text-sm font-bold text-emerald-900 dark:text-emerald-300">
                    {adv.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-800/80 dark:text-emerald-200/70">
                    {adv.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Outcome-Driven Service Cards */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {t.services.items.map((service) => (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-emerald-400 hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-emerald-700"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 ring-1 ring-emerald-200/70 dark:bg-emerald-950/70 dark:ring-emerald-800/70">
                        <ServiceIcon id={service.id} />
                      </div>
                      {service.badge && (
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                      {service.title}
                    </h3>
                    <div className="mt-1 text-xs font-semibold text-[#059669] dark:text-emerald-400">
                      {service.outcome}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      <strong className="font-semibold text-slate-700 dark:text-slate-200">
                        {t.services.bestForPrefix}
                      </strong>{" "}
                      {service.bestFor}
                    </span>
                    <a
                      href={siteConfig.links.telegramHire}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#059669] transition-colors hover:text-[#047857] dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      {service.ctaLabel}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Founder About Section */}
        <section id="about" className="scroll-mt-16 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-[#111827] sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {t.about.eyebrow}
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {t.about.title}
                </h2>
                <div className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {t.about.role}
                </div>

                <blockquote className="mt-5 border-l-2 border-[#059669] pl-4 text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {t.about.quote}
                </blockquote>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {t.about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-600 dark:hover:text-emerald-400"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#0A66C2] dark:text-sky-400" />
                    {t.about.linkedinCta}
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#059669] transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    {t.about.telegramCta}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-3 gap-3">
                  {t.about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="text-xl font-bold text-[#059669] dark:text-emerald-400 sm:text-2xl">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70">
                  <BrandLogo className="h-12 w-12 shrink-0" />
                  <div>
                    <div className="text-base font-bold text-slate-900 dark:text-white">
                      {siteConfig.brandEn}
                    </div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {siteConfig.brandKm} · {siteConfig.telegramHandle}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Frictionless Final CTA */}
        <section id="contact" className="scroll-mt-16 pb-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-12 text-white dark:bg-[#111827] dark:ring-1 dark:ring-slate-800 sm:px-12 sm:py-16">
              <div className="max-w-2xl">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  {t.contact.eyebrow}
                </div>
                <h2 className="mt-2 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
                  {t.contact.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Primary Telegram Block */}
                <div className="flex flex-col justify-between rounded-2xl bg-[#059669] p-6 lg:col-span-7">
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
                      <TelegramIcon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">
                      {t.contact.telegramTitle}
                    </h3>
                    <p className="mt-1 text-sm text-emerald-50/90">{t.contact.telegramDesc}</p>

                    <div className="mt-5">
                      <div className="text-xs font-medium text-emerald-100/90">
                        {t.contact.quickTopicsLabel}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {t.contact.quickTopics.map((topic) => (
                          <a
                            key={topic.label}
                            href={
                              topic.href === "pos"
                                ? siteConfig.links.telegramPos
                                : siteConfig.links.telegramHire
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/25"
                          >
                            {topic.label}
                            <ArrowUpRightIcon className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <a
                      href={siteConfig.links.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#047857] shadow-sm transition-colors hover:bg-emerald-50"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      {t.contact.telegramCta}
                    </a>
                  </div>
                </div>

                {/* Secondary LinkedIn Track Record Block */}
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-700 bg-slate-800/70 p-6 transition-colors hover:border-slate-500 hover:bg-slate-800 lg:col-span-5"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sky-400">
                      <LinkedInIcon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {t.contact.linkedinTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">{t.contact.linkedinDesc}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100">
                    {t.contact.linkedinCta}
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </div>

              <p className="mt-6 text-xs text-slate-400">{t.contact.note}</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 py-10 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-8 w-8 shrink-0" />
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {siteConfig.brandEn} · {siteConfig.brandKm}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {t.footer.tagline}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span>
              © {siteConfig.year} {siteConfig.brandEn}. {t.footer.rights} {t.footer.builtBy}{" "}
              {lang === "km" ? siteConfig.founderKm : siteConfig.founderEn}.
            </span>
            <div className="flex items-center gap-2">
              <a
                href={siteConfig.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-700 dark:hover:text-emerald-400"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-700 dark:hover:text-emerald-400"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 p-2.5 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1120]/95 sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href="#product"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <WifiOffIcon className="h-3.5 w-3.5 text-[#059669] dark:text-emerald-400" />
            {t.mobileBar.pos}
          </a>
          <a
            href={siteConfig.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#059669] px-3 py-2.5 text-xs font-bold text-white shadow-sm"
          >
            <TelegramIcon className="h-3.5 w-3.5" />
            {t.mobileBar.telegram}
          </a>
        </div>
      </div>
    </div>
  );
}
