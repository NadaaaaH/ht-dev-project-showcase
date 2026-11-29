import { memo, useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  FileText,
  Layers3,
  Languages,
  MessageCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  addons,
  includedBenefits,
  portfolioProjects,
  prices,
  projectCategories,
  projects,
} from "@/lib/ht-dev-data";
import { MediaLoop } from "@/components/MediaLoop";
import { LocalizedContent, type Language } from "@/lib/localization";
import { submitOrderToSheets } from "@/lib/order-sheet";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HaifaTeam Dev | Jasa Pembuatan Proyek Software" },
      {
        name: "description",
        content:
          "HaifaTeam Dev menyediakan jasa pembuatan proyek software, website, aplikasi Android, UI/UX, dan integrasi AI dengan pengerjaan rapi dan harga transparan.",
      },
      { property: "og:title", content: "HaifaTeam Dev | Jasa Pembuatan Proyek Software" },
      {
        property: "og:description",
        content:
          "Jasa pembuatan proyek software, website, aplikasi Android, UI/UX, dan integrasi AI bersama HaifaTeam Dev.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HTDevSite,
});

const panels = [
  { id: "portofolio", label: "Portofolio" },
  { id: "beranda", label: "Beranda" },
  { id: "order", label: "Harga & Order" },
] as const;

const motionEase = [0.22, 1, 0.36, 1] as const;
const WA_NUMBER = "6285118537451"; // international format, no "+", no spaces, no leading 0

function HTDevSite() {
  const [activePanel, setActivePanel] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    projectCategories[0] ?? "Web Statis",
  );
  const [language, setLanguage] = useState<Language>("id");
  const touchStart = useRef<{ x: number; y: number; eligible: boolean } | null>(null);
  const reduceMotion = useReducedMotion();

  const changePanel = useCallback((nextPanel: number) => {
    const boundedIndex = Math.max(0, Math.min(panels.length - 1, nextPanel));
    setActivePanel(boundedIndex);
    const id = panels[boundedIndex]?.id;
    if (id) window.history.replaceState(null, "", `#${id}`);
  }, []);

  useEffect(() => {
    const syncHash = () => {
      const hashIndex = panels.findIndex((panel) => panel.id === window.location.hash.slice(1));
      if (hashIndex !== -1) setActivePanel(hashIndex);
    };
    if (!window.location.hash) window.history.replaceState(null, "", "#beranda");
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      )
        return;
      if (event.key === "ArrowLeft") changePanel(activePanel - 1);
      if (event.key === "ArrowRight") changePanel(activePanel + 1);
    };
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePanel, changePanel]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const excluded = target.closest("button, a, input, textarea, select, [data-no-panel-swipe]");
    const point = event.touches[0];
    touchStart.current = point ? { x: point.clientX, y: point.clientY, eligible: !excluded } : null;
  };
  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const point = event.changedTouches[0];
    touchStart.current = null;
    if (!start?.eligible || !point) return;
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) > 85 && Math.abs(dx) > Math.abs(dy) * 1.4)
      changePanel(activePanel + (dx < 0 ? 1 : -1));
  };

  return (
    <main className="site-backdrop min-h-screen px-0 py-0 sm:px-3 sm:py-3" lang={language}>
      <div className="site-shell mx-auto flex max-w-[1480px] flex-col overflow-hidden">
        <LocalizedContent language={language}>
          <header className="site-header items-center gap-3 px-4 py-4 sm:px-8 sm:py-5">
            <a
              className="brand-lockup min-w-0"
              href="#beranda"
              onClick={() => changePanel(1)}
              aria-label="HT Dev, ke beranda"
            >
              <span className="brand-mark" aria-hidden="true">
                <img src="/logo.png" alt="" className="brand-logo" />
              </span>
              <span className="brand-name">
                HT Dev<span className="brand-period">.</span>
                <span className="brand-caption">
                  HaifaTeam Dev · Jasa Pembuatan Proyek Software
                </span>
              </span>
            </a>
            <nav className="panel-tabs" aria-label="Navigasi utama" role="tablist">
              {panels.map((panel, index) => (
                <button
                  key={panel.id}
                  type="button"
                  role="tab"
                  aria-selected={activePanel === index}
                  aria-controls={`panel-${panel.id}`}
                  className={`panel-tab ${activePanel === index ? "is-active" : ""}`}
                  onClick={() => changePanel(index)}
                >
                  {activePanel === index && (
                    <motion.span
                      layoutId="active-tab"
                      className="tab-indicator"
                      transition={{ duration: reduceMotion ? 0 : 0.32, ease: motionEase }}
                    />
                  )}
                  <span>{panel.label}</span>
                </button>
              ))}
            </nav>
            <button
              type="button"
              className="language-toggle"
              aria-label={
                language === "id" ? "Change language to English" : "Ganti bahasa ke Indonesia"
              }
              onClick={() => setLanguage((current) => (current === "id" ? "en" : "id"))}
            >
              <Languages size={16} aria-hidden="true" />
              <span>{language === "id" ? "EN" : "ID"}</span>
            </button>
          </header>
        </LocalizedContent>

        <div
          className="panel-window flex-1"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <LocalizedContent language={language}>
            <motion.div
              className="panel-track"
              initial={false}
              animate={{ x: `${activePanel * -33.333333}%` }}
              transition={{ duration: reduceMotion ? 0 : 0.62, ease: motionEase }}
            >
              <section
                id="panel-portofolio"
                className="panel-slide"
                role="tabpanel"
                aria-label="Portofolio"
              >
                <PortfolioPanel
                  language={language}
                  onOrder={(category) => {
                    setSelectedCategory(category);
                    changePanel(2);
                  }}
                />
              </section>
              <section
                id="panel-beranda"
                className="panel-slide"
                role="tabpanel"
                aria-label="Beranda"
              >
                <HomePanel language={language} onPanelChange={changePanel} />
              </section>
              <section
                id="panel-order"
                className="panel-slide"
                role="tabpanel"
                aria-label="Harga dan Order"
              >
                <OrderPanel
                  language={language}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              </section>
            </motion.div>
          </LocalizedContent>
        </div>

        <LocalizedContent language={language}>
          <footer className="site-footer flex flex-col gap-2 border-t border-border/70 px-5 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <button
              type="button"
              className="edge-navigation edge-previous"
              aria-label="Buka panel sebelumnya"
              onClick={() => changePanel(activePanel - 1)}
              disabled={activePanel === 0}
            >
              <ArrowLeft size={16} />
            </button>
            <div className="site-footer-copy">
              <span>© 2026 Haifa Team Dev.</span>
              <span className="footer-services">Jasa Pembuatan Proyek Software</span>
            </div>
            <button
              type="button"
              className="edge-navigation edge-next"
              aria-label="Buka panel berikutnya"
              onClick={() => changePanel(activePanel + 1)}
              disabled={activePanel === panels.length - 1}
            >
              <ArrowRight size={16} />
            </button>
          </footer>
        </LocalizedContent>
      </div>
    </main>
  );
}

const HOME_FEATURES = [
  {
    icon: <FileText size={44} strokeWidth={1.75} />,
    title: "Harga Transparan di Awal",
    text: "Biaya jelas sejak awal; biaya tambahan disepakati sebelum DP.",
  },
  {
    icon: <Layers3 size={44} strokeWidth={1.75} />,
    title: "Hak Milik Penuh 100%",
    text: "Source code, database, dan deployment jadi milikmu setelah pelunasan.",
  },
  {
    icon: <Code2 size={44} strokeWidth={1.75} />,
    title: "Kode Bersih + Dokumentasi",
    text: "Kode rapi, README, dan panduan PDF untuk pengembangan berikutnya.",
  },
  {
    icon: <Check size={44} strokeWidth={1.75} />,
    title: "Revisi & Garansi Terjamin",
    text: "3x revisi dalam 7 hari dan garansi bug selama 14 hari.",
  },
] as const;

const FeatureCard = memo(function FeatureCard({
  feature,
  index,
  language,
}: {
  feature: (typeof HOME_FEATURES)[number];
  index: number;
  language: Language;
}) {
  const [isTapped, setIsTapped] = useState(false);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    };
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    setIsTapped(true);
  }, []);

  const handlePointerEnd = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => {
      setIsTapped(false);
    }, 180);
  }, []);

  return (
    <div
      className={`feature-card-wrap${isTapped ? " feature-card-tapped" : ""}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
    >
      <article className={`feature-card feature-tint-${index + 1}`}>
        <div className="feature-top">
          <div className="feature-icon" aria-hidden="true">
            {feature.icon}
          </div>
          <LocalizedContent language={language}>
            <h2>{feature.title}</h2>
          </LocalizedContent>
        </div>
        <svg
          className="feature-wave"
          viewBox="0 0 400 36"
          preserveAspectRatio="none"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M0,16 C66,2 133,2 200,16 S333,30 400,16 V36 H0 Z"
            fill="currentColor"
            shapeRendering="geometricPrecision"
          />
        </svg>
        <div className="feature-detail">
          <span className="feature-number">0{index + 1}</span>
          <LocalizedContent language={language}>
            <p>{feature.text}</p>
          </LocalizedContent>
        </div>
      </article>
    </div>
  );
});

type StickerKind = "sparkle" | "laptop" | "code" | "plane" | "badge" | "bulb" | "cursor";

function Sticker({ kind, className = "" }: { kind: StickerKind; className?: string }) {
  return (
    <span className={`sticker sticker-${kind} ${className}`} aria-hidden="true">
      {kind === "sparkle" && (
        <svg viewBox="0 0 64 64" focusable="false">
          <path
            d="M32 4 39 24 60 32 39 39 32 60 24 39 4 32 24 24Z"
            fill="var(--peach)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="7"
          />
          <path
            d="m49 4 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"
            fill="var(--primary)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="4"
          />
        </svg>
      )}
      {kind === "laptop" && (
        <svg viewBox="0 0 72 64" focusable="false">
          <rect
            x="12"
            y="7"
            width="48"
            height="38"
            rx="6"
            fill="var(--primary)"
            stroke="white"
            strokeWidth="7"
          />
          <rect x="19" y="14" width="34" height="24" rx="2" fill="var(--lavender-soft)" />
          <path
            d="M6 49h60l-6 8H12Z"
            fill="var(--peach)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="6"
          />
          <path d="M30 50h12" stroke="var(--primary)" strokeLinecap="round" strokeWidth="3" />
        </svg>
      )}
      {kind === "code" && (
        <svg viewBox="0 0 72 64" focusable="false">
          <path
            d="m24 13-16 19 16 19M48 13l16 19-16 19M42 8 30 56"
            fill="none"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="12"
          />
          <path
            d="m24 13-16 19 16 19M48 13l16 19-16 19M42 8 30 56"
            fill="none"
            stroke="var(--primary)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5"
          />
        </svg>
      )}
      {kind === "plane" && (
        <svg viewBox="0 0 72 64" focusable="false">
          <path
            d="m8 29 55-20-20 48-9-19Z"
            fill="var(--peach)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="7"
          />
          <path
            d="m34 38 29-29-20 48-9-19Z"
            fill="var(--primary)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="5"
          />
          <path
            d="M6 51c8 2 12 0 16-5"
            fill="none"
            stroke="var(--primary)"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
      )}
      {kind === "badge" && (
        <svg viewBox="0 0 64 68" focusable="false">
          <path
            d="m32 4 8 5 10-1 4 10 7 7-4 10 1 10-9 6-5 9-11-2-10 2-6-9-9-6 1-10-4-10 7-7 4-10 10 1Z"
            fill="var(--peach)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="6"
          />
          <path
            d="m19 33 9 9 18-20"
            fill="none"
            stroke="var(--primary)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="6"
          />
        </svg>
      )}
      {kind === "bulb" && (
        <svg viewBox="0 0 64 68" focusable="false">
          <path
            d="M32 8a20 20 0 0 0-12 36c4 3 5 7 5 10h14c0-3 1-7 5-10A20 20 0 0 0 32 8Z"
            fill="var(--lavender-soft)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="7"
          />
          <path
            d="M25 54h14m-12 7h10M32 1v-1M7 12l-4-4m54 4 4-4M7 32H1m62 0h-6"
            fill="none"
            stroke="var(--primary)"
            strokeLinecap="round"
            strokeWidth="4"
          />
          <path
            d="M25 28c2-5 12-5 14 0"
            fill="none"
            stroke="var(--peach-dark)"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
      )}
      {kind === "cursor" && (
        <svg viewBox="0 0 64 68" focusable="false">
          <path
            d="M12 7c-.2-4 4-5.8 7-3l36 32c3 2.8 1.4 7.3-2.7 7.8l-13 1.5 8 12.5c1.7 2.7.7 6.1-2.3 7.2l-4 1.5c-2.6 1-5.6-.1-6.9-2.6l-7-13.5-8 9.5c-2.7 3.2-7.8 1.5-8-2.7Z"
            fill="var(--primary)"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="7"
          />
          <path
            d="m24 22 5 5m5 7c2-2 5-2 7 0m-8 5 5 1"
            fill="none"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
      )}
    </span>
  );
}

function HomePanel({
  language,
  onPanelChange,
}: {
  language: Language;
  onPanelChange: (index: number) => void;
}) {
  return (
    <div className="home-panel content-wrap">
      <LocalizedContent language={language}>
        <div className="sticker-hero-layer" aria-hidden="true">
          <Sticker kind="sparkle" className="sticker-hero-sparkle" />
          <Sticker kind="laptop" className="sticker-hero-laptop" />
          <Sticker kind="code" className="sticker-hero-code" />
          <Sticker kind="plane" className="sticker-hero-plane" />
        </div>
        <div className="hero-intro">
          <p className="hero-headline">
            Pembuatan Software
            <br className="desktop-break" />{" "}
            <span className="headline-highlight">Cepat &amp; Rapi</span> untuk
            <br className="desktop-break" /> Bisnis, Tugas, dan Ide Kreatifmu.
          </p>
          <h1 className="hero-copy">
            Jasa Pembuatan Website, Aplikasi Android, UI/UX Design, &amp; Machine Learning dengan
            kode yang bersih, alur jelas, dan harga masuk akal.
          </h1>
          <div className="hero-actions" />
          <div className="hero-proof" />
        </div>
        <div className="sticker-mobile-hero" aria-hidden="true">
          <Sticker kind="sparkle" />
          <Sticker kind="code" />
          <Sticker kind="plane" />
          <Sticker kind="bulb" className="sticker-tablet-bulb" />
        </div>
        <section className="feature-section" aria-label="Keunggulan HT Dev">
          <div className="feature-grid">
            {HOME_FEATURES.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                index={index}
                language={language}
              />
            ))}
          </div>
        </section>
        <div className="sticker-section-row" aria-hidden="true">
          <Sticker kind="badge" className="sticker-section-desktop" />
          <Sticker kind="bulb" className="sticker-section-bulb" />
          <Sticker kind="cursor" className="sticker-section-desktop" />
        </div>
        <section className="process-section" aria-labelledby="process-title">
          <header className="process-heading">
            <h2 id="process-title">Alur Pemesanan</h2>
            <span className="process-heading-accent" aria-hidden="true" />
            <p>Dari pesan sampai proyek jadi, ini alurnya.</p>
          </header>
          <div className="process-steps">
            {[
              {
                number: "01",
                title: "Pemesanan",
                description:
                  "Mau tanya-tanya dulu atau minta perkiraan harga? Boleh lewat DM sosial media. Kalau sudah siap memesan, isi form order di halaman Harga & Order. Pemesanan resmi selalu lewat form ini.",
                link: true,
              },
              {
                number: "02",
                title: "DP & Persiapan Bahan",
                description:
                  "Bayar DP 50% dan kamu akan menerima invoice. Setelah itu ada 3 hari untuk menyiapkan bahan: warna, desain, isi konten, referensi, dan gambaran proyek yang kamu mau. Format bebas, lewat chat atau dokumen lengkap. Makin lengkap, makin pas hasilnya.",
              },
              {
                number: "03",
                title: "Proses Pengerjaan",
                description:
                  "Untuk pengerjaan lebih dari 7 hari, kami mengirim laporan progres setiap 3 hari. Kamu selalu tahu apa yang sudah jadi, jadi tidak perlu khawatir proyekmu terbengkalai.",
              },
              {
                number: "04",
                title: "Review & Revisi",
                description:
                  "Hasil dicek dulu olehmu lewat versi demo. Tersedia 7 hari dan maksimal 3x revisi untuk perbaikan fitur atau desain yang sudah disepakati. Penambahan fitur baru tidak termasuk revisi.",
              },
              {
                number: "05",
                title: "Pelunasan & Serah Terima",
                description:
                  "Lunasi sisa pembayaran, lalu kamu menerima Starter Guide PDF, README, dan repository GitHub. Kami memandu langkah deployment di akunmu sendiri. Setelah itu proyek selesai dan semuanya jadi milikmu.",
              },
            ].map((step, index) => (
              <motion.article
                className={`process-step ${index % 2 === 1 ? "process-step-reverse" : ""}`}
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: motionEase }}
              >
                <div className="process-step-copy">
                  <h3>{step.title}</h3>
                  <span className="process-step-accent" aria-hidden="true" />
                  <p>{step.description}</p>
                  {step.link && (
                    <button
                      type="button"
                      className="process-order-link"
                      onClick={() => onPanelChange(2)}
                    >
                      Ke form order →
                    </button>
                  )}
                </div>
                <span className="process-step-number" aria-hidden="true">
                  {step.number}
                </span>
              </motion.article>
            ))}
          </div>
        </section>
        <button
          type="button"
          className="home-cta"
          aria-label="Mulai diskusi"
          onClick={() => onPanelChange(2)}
        >
          <span className="home-cta-copy">
            <span className="home-cta-questions">
              <span>Project kuliah belum kelar?</span>
              <span>Butuh website untuk usaha atau event?</span>
              <span>Punya ide aplikasi yang belum terwujud?</span>
            </span>
            <span className="home-cta-headline">Ayo selesaikan bersama HT Dev.</span>
          </span>
          <span className="home-cta-arrow" aria-hidden="true">
            <ArrowRight size={22} />
          </span>
        </button>
      </LocalizedContent>
    </div>
  );
}

function PortfolioPanel({
  language,
  onOrder,
}: {
  language: Language;
  onOrder: (category: string) => void;
}) {
  return (
    <div className="portfolio-panel content-wrap">
      <LocalizedContent language={language}>
        <div className="page-heading-row">
          <h1 className="page-title">
            {"Bukti, "}
            <span className="title-underline">bukan janji.</span>
          </h1>
        </div>
      </LocalizedContent>
      <PortfolioProjectGallery language={language} />
      <LocalizedContent language={language}>
        <div className="portfolio-end-note">
          <span>Butuh yang seperti ini untuk kuliah, usaha, atau event?</span>
          <Button
            variant="ghost"
            className="text-link-button"
            onClick={() => onOrder("Website Static")}
          >
            Ceritakan kebutuhanmu →
          </Button>
        </div>
      </LocalizedContent>
    </div>
  );
}

const CARDS_PER_ROW = 4;

function PortfolioProjectGallery({ language }: { language: Language }) {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const handleMobileSelect = useCallback((globalIdx: number, cardEl: HTMLButtonElement | null) => {
    setMobileActiveIdx(globalIdx);
    if (!cardEl) return;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      const slideEl = cardEl.closest(".panel-slide") as HTMLElement | null;
      if (!slideEl) return;
      const cardRect = cardEl.getBoundingClientRect();
      const slideRect = slideEl.getBoundingClientRect();
      if (cardRect.top < slideRect.top + 12 || cardRect.bottom > slideRect.bottom - 12) {
        slideEl.scrollTo({
          top: Math.max(0, slideEl.scrollTop + (cardRect.top - slideRect.top) - 12),
          behavior: "smooth",
        });
      }
    }, 520);
  }, []);

  // Split projects into rows of max 4.
  const rows: (typeof portfolioProjects)[] = [];
  for (let i = 0; i < portfolioProjects.length; i += CARDS_PER_ROW) {
    rows.push(portfolioProjects.slice(i, i + CARDS_PER_ROW));
  }

  return (
    <div
      className="portfolio-gallery-rows"
      aria-label={language === "id" ? "Galeri proyek" : "Project gallery"}
    >
      {rows.map((rowItems, rowIdx) => (
        <PortfolioRow
          key={rowIdx}
          items={rowItems}
          language={language}
          rowIndex={rowIdx}
          isMobile={isMobile}
          mobileActiveIdx={mobileActiveIdx}
          onMobileSelect={handleMobileSelect}
        />
      ))}
    </div>
  );
}

function PortfolioRow({
  items,
  language,
  rowIndex,
  isMobile,
  mobileActiveIdx,
  onMobileSelect,
}: {
  items: typeof portfolioProjects;
  language: Language;
  rowIndex: number;
  isMobile: boolean;
  mobileActiveIdx: number;
  onMobileSelect: (globalIdx: number, cardEl: HTMLButtonElement | null) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const [isRowVisible, setIsRowVisible] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsRowVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rowRef}
      className="portfolio-gallery"
      aria-label={
        language === "id" ? `Baris portofolio ${rowIndex + 1}` : `Portfolio row ${rowIndex + 1}`
      }
    >
      {items.map((item, idx) => {
        const globalIdx = rowIndex * CARDS_PER_ROW + idx;
        const isActive = isMobile ? mobileActiveIdx === globalIdx : activeIdx === idx;
        return (
          <PortfolioProjectCard
            key={item.id}
            item={item}
            language={language}
            isActive={isActive}
            isMobile={isMobile}
            isRowVisible={isRowVisible}
            onSelect={(cardEl) => {
              if (isMobile) {
                onMobileSelect(globalIdx, cardEl);
              } else {
                setActiveIdx(idx);
              }
            }}
          />
        );
      })}
    </div>
  );
}

interface PortfolioProjectCardProps {
  item: (typeof portfolioProjects)[number];
  language: Language;
  isActive: boolean;
  isMobile: boolean;
  isRowVisible: boolean;
  onSelect: (cardEl: HTMLButtonElement | null) => void;
}

const PortfolioProjectCard = memo(function PortfolioProjectCard({
  item,
  language,
  isActive,
  isMobile,
  isRowVisible,
  onSelect,
}: PortfolioProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const title = item.title[language];
  const category = item.category[language];
  const desc = item.desc[language];
  const checks = item.checks[language];

  return (
    <button
      ref={cardRef}
      type="button"
      className={`project-card ${isActive ? "project-expanded" : "project-collapsed"}`}
      onClick={() => onSelect(cardRef.current)}
      aria-label={title}
      aria-pressed={isActive}
    >
      <div className="project-media-stage">
        {/* Media slideshow / paused initial frame */}
        <MediaLoop
          items={item.media}
          projectId={item.id}
          isActive={isActive}
          isPaused={!isRowVisible}
        />

        {/* Gradient shade overlay */}
        <span className="project-shade" aria-hidden="true" />

        {/* Collapsed controls */}
        <span className="collapsed-project-mark" aria-hidden={isActive}>
          <span className="collapsed-project-icon" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
          <ChevronDown className="collapsed-project-chevron" size={18} aria-hidden="true" />
        </span>
      </div>

      {/* Keep one title node mounted while the card changes state. */}
      <div className="project-card-copy-wrap">
        <span className="project-card-copy">
          <strong className="project-card-title">{title}</strong>
          {(!isMobile || isActive) && <small className="project-card-category">{category}</small>}
          <span className="project-card-info" aria-hidden={!isActive}>
            <span className="project-card-description">{desc}</span>
            <span className="project-card-features">
              {checks.map((check) => (
                <span key={check}>
                  <Check size={12} aria-hidden="true" />
                  <span>{check}</span>
                </span>
              ))}
            </span>
          </span>
        </span>
      </div>
    </button>
  );
});

function OrderPanel({
  language,
  selectedCategory,
  setSelectedCategory,
}: {
  language: Language;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}) {
  const [termsOpen, setTermsOpen] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [includeAddons, setIncludeAddons] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useEffect(() => {
    if (!termsOpen) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTermsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [termsOpen]);

  function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("nama") ?? "").trim();
    const category = String(formData.get("kategori") ?? "").trim();
    const duration = String(formData.get("deadline") ?? "").trim();
    const description = String(formData.get("deskripsi") ?? "").trim();
    const portfolioAllowed = formData.has("izin_portofolio");
    const addonDetails = includeAddons
      ? selectedAddons.map((addon) => `- ${addon}`).join("\n")
      : "- Tidak memilih add-on";
    const message = `*ORDER & DISCUSSION - HT Dev*\n\n*Nama:* ${name}\n*Kategori:* ${category}\n*Durasi:* ${duration}\n\n*Kebutuhan & Fitur:*\n${description}\n\n*Add-on:*\n${addonDetails}\n\n*Diskon portofolio Rp25.000:* ${portfolioAllowed ? "Ya" : "Tidak"}\n\nMohon dicek ya, terima kasih!`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    submitOrderToSheets({
      data: {
        nama: name,
        kategori: category,
        tenggat: duration,
        addon: includeAddons ? selectedAddons.join("\n") : "",
        deskripsi: description,
        portofolio: portfolioAllowed,
      },
    }).catch(() => {});
    const openedWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (!openedWindow) window.location.href = url;
    setSubmittedWhatsAppUrl(url);
  }

  function reopenWhatsApp() {
    if (!submittedWhatsAppUrl) return;
    const openedWindow = window.open(submittedWhatsAppUrl, "_blank", "noopener,noreferrer");
    if (!openedWindow) window.location.href = submittedWhatsAppUrl;
  }

  const exclusivePackage = prices.find((item) => item.name === "Paket Eksklusif");

  return (
    <div className="order-panel content-wrap">
      <LocalizedContent language={language}>
        <div className="order-layout">
          <section className="price-column" aria-labelledby="price-list-heading">
            <div className="price-title-row">
              <h1 className="page-title">
                <span className="title-underline">Pricelist</span>
              </h1>
              <button
                type="button"
                className="terms-pill"
                onClick={() => setTermsOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={termsOpen}
                aria-controls="terms-dialog"
              >
                <FileText size={14} aria-hidden="true" />
                Syarat &amp; Ketentuan
              </button>
            </div>
            <div className="column-heading">
              <div>
                <h2 id="price-list-heading">Skema</h2>
              </div>
              <span className="price-note">harga akhir menyesuaikan kompleksitas proyek.</span>
            </div>
            <div className="price-list">
              {prices
                .filter((item) => item.name !== "Paket Eksklusif")
                .map((item, index) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`price-row ${selectedCategory === item.name ? "price-row-selected" : ""}`}
                    onClick={() => {
                      setSelectedCategory(item.name);
                      document
                        .getElementById("order-form")
                        ?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    aria-pressed={selectedCategory === item.name}
                  >
                    <span className="price-row-number">0{index + 1}</span>
                    <span className="price-row-copy">
                      <strong>{item.name}</strong>
                      <small>{item.note}</small>
                      <span className="price-points">{item.points.join(" · ")}</span>
                    </span>
                    <span className="price-row-footer">
                      <span className="price-value">{item.price}</span>
                      <span className="price-arrow">
                        <ArrowUpRight size={16} />
                      </span>
                    </span>
                  </button>
                ))}
            </div>
            <section className="terms-block addon-static" aria-labelledby="addons-heading">
              <h3 className="addon-heading" id="addons-heading">
                <span>
                  <FileText size={17} /> Add-On Opsional
                </span>
              </h3>
              <div className="addon-list">
                {addons.map((addon) => (
                  <article className="addon-row" key={addon.id}>
                    {addon.id === "machine-learning" || addon.id === "additional-revisions" ? (
                      <>
                        <div className="addon-card-heading addon-card-heading-full-width">
                          <div>
                            <strong>{addon.name}</strong>
                            <small>{addon.note}</small>
                          </div>
                          <b>{addon.price}</b>
                        </div>
                      </>
                    ) : addon.id === "figma" ? (
                      <>
                        <div className="addon-card-heading">
                          <strong>{addon.name} (Wireframe Lo-Fi + Desain Hi-Fi)</strong>
                        </div>
                        <div className="addon-suboptions">
                          {addon.options.map((option) => (
                            <div className="addon-suboption" key={option.id}>
                              <div className="addon-option-heading">
                                <strong>{option.name}</strong>
                                <b>{option.price}</b>
                              </div>
                              <small>{option.note}</small>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="addon-card-heading">
                          <strong>
                            {language === "en"
                              ? "Formal System Design Documents"
                              : "Dokumen Formal Perancangan Sistem"}
                          </strong>
                        </div>
                        <small>{addon.note}</small>
                        <div className="addon-suboptions">
                          {addon.options.map((option) => (
                            <div className="addon-suboption" key={option.id}>
                              <div className="addon-option-heading">
                                <strong>
                                  {option.name}
                                  {"badge" in option && (
                                    <small className="addon-inline-note">{option.badge}</small>
                                  )}
                                </strong>
                                <b>{option.price}</b>
                              </div>
                            </div>
                          ))}
                          <div className="addon-suboption">
                            <div className="addon-option-heading">
                              <strong>{addon.verification.name}</strong>
                              <b>{addon.verification.price}</b>
                            </div>
                            <small>{addon.verification.note}</small>
                          </div>
                        </div>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </section>
            <div className="benefits-block">
              <span className="column-kicker">TERMASUK DI SETIAP PROYEK</span>
              <ul className="benefits-list">
                {includedBenefits.map((benefit) => (
                  <li key={benefit}>
                    <Check size={14} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            {exclusivePackage && (
              <button
                type="button"
                className={`exclusive-card ${selectedCategory === exclusivePackage.name ? "exclusive-card-selected" : ""}`}
                onClick={() => {
                  setSelectedCategory(exclusivePackage.name);
                  document
                    .getElementById("order-form")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                aria-pressed={selectedCategory === exclusivePackage.name}
              >
                <span className="exclusive-card-top">
                  <span className="exclusive-number">05</span>
                  <strong className="exclusive-name">{exclusivePackage.name}</strong>
                  <span className="exclusive-card-footer">
                    <strong className="exclusive-price">{exclusivePackage.price}</strong>
                    <span className="exclusive-arrow">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span className="exclusive-note">{exclusivePackage.note}</span>
                <span className="exclusive-points">
                  {exclusivePackage.points.map((point) => (
                    <span key={point}>
                      <Check size={14} aria-hidden="true" />
                      {point}
                    </span>
                  ))}
                </span>
              </button>
            )}
            {portalTarget &&
              createPortal(
                <AnimatePresence>
                  {termsOpen && (
                    <motion.div
                      className="terms-modal-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setTermsOpen(false);
                      }}
                    >
                      <motion.section
                        id="terms-dialog"
                        className="terms-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="terms-modal-title"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                      >
                        <header className="terms-modal-header">
                          <h2 id="terms-modal-title">
                            {language === "en" ? "Terms & Conditions" : "Syarat & Ketentuan"}
                          </h2>
                          <button
                            type="button"
                            className="terms-modal-close"
                            onClick={() => setTermsOpen(false)}
                            aria-label={
                              language === "en"
                                ? "Close terms and conditions"
                                : "Tutup syarat dan ketentuan"
                            }
                          >
                            <X size={18} aria-hidden="true" />
                          </button>
                        </header>
                        <div className="terms-modal-content">
                          {[
                            {
                              id: "pricing",
                              title: language === "en" ? "Pricing & costs" : "Harga & biaya",
                              items:
                                language === "en"
                                  ? [
                                      "Listed prices are minimum prices for basic specifications. The final cost depends on complexity, number of pages, features, and add-ons, and is agreed before the deposit.",
                                      "Timeline affects pricing: Standard (more than 14 business days) ×1.0, Express (7–14 business days) ×1.25, Urgent (under 7 business days) ×1.5.",
                                      "A Rp25,000 discount applies if the project may be featured in our portfolio and promotional materials.",
                                      "Paid domain and hosting fees are not included.",
                                    ]
                                  : [
                                      "Harga yang tertera adalah harga minimum untuk spesifikasi dasar. Biaya akhir menyesuaikan kompleksitas, jumlah halaman, fitur, dan add-on, dan disepakati sebelum DP.",
                                      "Durasi pengerjaan memengaruhi harga: Normal (lebih dari 14 hari kerja) ×1,0, Ekspres (7–14 hari kerja) ×1,25, Mendesak (kurang dari 7 hari kerja) ×1,5.",
                                      "Diskon Rp25.000 berlaku jika proyek boleh dijadikan portofolio dan bahan promosi.",
                                      "Biaya domain dan hosting berbayar tidak termasuk.",
                                    ],
                            },
                            {
                              id: "payment",
                              title: language === "en" ? "Payment" : "Pembayaran",
                              items:
                                language === "en"
                                  ? [
                                      "A 50% deposit is due before work begins. It is non-refundable if the orderer cancels the project unilaterally.",
                                      "The remaining 50% is due after the demo and revision period end.",
                                    ]
                                  : [
                                      "DP 50% dibayar sebelum pengerjaan dimulai. DP tidak dapat dikembalikan jika proyek dibatalkan sepihak oleh pemesan.",
                                      "Pelunasan 50% dibayar setelah demo dan masa revisi berakhir.",
                                    ],
                            },
                            {
                              id: "work",
                              title: language === "en" ? "Work & revisions" : "Pengerjaan & revisi",
                              items:
                                language === "en"
                                  ? [
                                      "Three minor revisions are included within 7 days after the demo. Revisions are limited to the original specifications. New features or additional revisions incur extra charges.",
                                      "If the client is more than 3 days late providing content or answers, the deadline moves by the length of the delay.",
                                      "Mobile apps are for Android only (APK file). iOS versions and Google Play Store publishing are not included.",
                                    ]
                                  : [
                                      "Gratis 3x revisi minor dalam 7 hari setelah demo. Revisi hanya perbaikan dari spesifikasi awal. Fitur baru atau revisi tambahan dikenakan biaya.",
                                      "Jika klien terlambat menyediakan konten atau jawaban lebih dari 3 hari, deadline mundur sesuai keterlambatan.",
                                      "Aplikasi mobile hanya untuk Android (file APK). Tidak termasuk versi iOS dan publikasi ke Google Play Store.",
                                    ],
                            },
                            {
                              id: "handoff",
                              title:
                                language === "en" ? "Handoff & warranty" : "Serah terima & garansi",
                              items:
                                language === "en"
                                  ? [
                                      "The demo runs on an HT Dev account. After full payment, the repository, hosting, and database are transferred to the orderer’s account.",
                                      "Once the deployment is running successfully in the orderer’s account, the contract between the orderer and HT Dev officially ends.",
                                      "Bug-fix warranty lasts 14 days after handoff and is void if the client modifies the code.",
                                    ]
                                  : [
                                      "Demo dijalankan di akun HT Dev. Setelah pelunasan, repository, hosting, dan database dipindahkan ke akun milik pemesan.",
                                      "Setelah Deployment berhasil berjalan di akun pemesan, maka kontrak antara pemesan dan HT Dev resmi berakhir.",
                                      "Garansi perbaikan bug 14 hari setelah serah terima, gugur jika kode diubah sendiri oleh klien.",
                                    ],
                            },
                            {
                              id: "privacy",
                              title: language === "en" ? "Confidentiality" : "Kerahasiaan",
                              items: [
                                language === "en"
                                  ? "Both parties keep data, account credentials, and sensitive information confidential during and after the project."
                                  : "Kedua pihak menjaga kerahasiaan data, kredensial akun, dan informasi sensitif selama dan setelah proyek.",
                              ],
                            },
                          ].map((group) => (
                            <section className="terms-group" key={group.id}>
                              <h3>{group.title}</h3>
                              <ul>
                                {group.items.map((item) => (
                                  <li key={item}>
                                    <Check size={13} aria-hidden="true" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}
                          <p className="terms-modal-footnote">
                            {language === "en"
                              ? "Any other details are agreed via chat before the DP."
                              : "Rincian lain disepakati lewat chat sebelum DP."}
                          </p>
                        </div>
                      </motion.section>
                    </motion.div>
                  )}
                </AnimatePresence>,
                portalTarget,
              )}
          </section>

          <section className="order-form-card" id="order-form" aria-labelledby="order-form-heading">
            <div className="form-heading">
              <div>
                <h2 id="order-form-heading">Pemesanan / Diskusi Harga</h2>
                <p>
                  Isi kebutuhanmu di bawah ini. Tim HT Dev akan menghubungimu dalam waktu kurang
                  dari 24 jam.
                </p>
              </div>
            </div>
            {submittedWhatsAppUrl ? (
              <div className="form-success" role="status">
                <span>
                  <Check aria-hidden="true" />
                </span>
                <div>
                  <strong>Pesanmu sudah disiapkan di WhatsApp. Tinggal tekan kirim ya!</strong>
                  <Button type="button" className="pill-button" onClick={reopenWhatsApp}>
                    <MessageCircle size={18} aria-hidden="true" />
                    Buka WhatsApp lagi
                  </Button>
                </div>
              </div>
            ) : (
              <form className="order-form" onSubmit={submitOrder}>
                <label className="form-field">
                  <span>
                    Nama lengkap / panggilan <i>*</i>
                  </span>
                  <input
                    name="nama"
                    type="text"
                    placeholder="Masukkan namamu atau nama brand/instansi..."
                    autoComplete="name"
                    required
                    minLength={2}
                  />
                </label>
                <div className="form-field-grid">
                  <label className="form-field">
                    <span>
                      Pilih skema layanan <i>*</i>
                    </span>
                    <select
                      name="kategori"
                      required
                      value={selectedCategory}
                      onChange={(event) => setSelectedCategory(event.target.value)}
                    >
                      {prices.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>
                      Target tenggat waktu <i>*</i>
                    </span>
                    <input
                      name="deadline"
                      type="text"
                      placeholder={
                        language === "id"
                          ? "Contoh: 26 Desember 2026"
                          : "Example: December 26, 2026"
                      }
                      required
                    />
                  </label>
                </div>
                <fieldset className="addon-choice">
                  <legend>Butuh add-on?</legend>
                  <label>
                    <input
                      type="radio"
                      name="pilih_addon"
                      value="Ya"
                      checked={includeAddons}
                      onChange={() => setIncludeAddons(true)}
                    />
                    <span>Ya</span>
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="pilih_addon"
                      value="Tidak"
                      checked={!includeAddons}
                      onChange={() => {
                        setIncludeAddons(false);
                        setSelectedAddons([]);
                      }}
                    />
                    <span>Tidak</span>
                  </label>
                </fieldset>
                {includeAddons && (
                  <fieldset className="addon-options">
                    <legend>Pilih add-on</legend>
                    {[
                      ["ml", "Machine Learning / Computer Vision", "+Rp300.000/fitur"],
                      [
                        "figma-parallel",
                        "Mockup UI/UX Figma, tanpa verifikasi",
                        "+Rp20.000/halaman",
                      ],
                      [
                        "figma-review",
                        "Mockup UI/UX Figma, dengan verifikasi",
                        "+Rp25.000/halaman",
                      ],
                      ["docs-bundle", "Dokumen Formal, paket lengkap", "+Rp280.000"],
                      ["docs-single", "Dokumen Formal, satuan", "+Rp75.000/dokumen"],
                      ["docs-verification", "Dokumen Formal, verifikasi bertahap", "+Rp50.000"],
                    ].map(([id, label, price]) => (
                      <label className="addon-option addon-form-row" key={id}>
                        <input
                          type="checkbox"
                          name="layanan_tambahan"
                          value={`${label} (${price})`}
                          checked={selectedAddons.includes(`${label} (${price})`)}
                          onChange={(event) => {
                            const addon = event.currentTarget.value;
                            const checked = event.currentTarget.checked;
                            setSelectedAddons((current) =>
                              checked
                                ? current.includes(addon)
                                  ? current
                                  : [...current, addon]
                                : current.filter((item) => item !== addon),
                            );
                          }}
                        />
                        <span>
                          <strong>{label}</strong>
                          <b>{price}</b>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                )}
                <label className="form-field">
                  <span>
                    Penjelasan desain & alur sistem <i>*</i>
                  </span>
                  <textarea
                    name="deskripsi"
                    placeholder="Ceritakan gambaran proyek, fitur utama, referensi desain, atau pertanyaan lainnya..."
                    rows={4}
                    required
                    minLength={10}
                  />
                </label>
                <label className="portfolio-consent">
                  <input
                    name="izin_portofolio"
                    type="checkbox"
                    value="Ya, dengan diskon Rp25.000"
                  />
                  <span className="consent-check">
                    <Check size={13} />
                  </span>
                  <span>
                    Saya mengizinkan proyek ditampilkan sebagai portofolio HT Dev{" "}
                    <strong>(diskon Rp25.000)</strong>
                  </span>
                </label>
                <Button type="submit" className="pill-button form-submit">
                  <MessageCircle size={19} aria-hidden="true" />
                  Kirim via WhatsApp
                </Button>
                <p className="response-note">Respon cepat, kurang dari 24 jam kerja.</p>
              </form>
            )}
          </section>
        </div>
      </LocalizedContent>
    </div>
  );
}
