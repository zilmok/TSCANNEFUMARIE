import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ALL_REVIEWS } from "@/data/reviews";
import logoAsset from "@/assets/ts-logo-clean.png";
import img9609 from "@/assets/img_9609.jpeg";
import img9610 from "@/assets/img_9610.jpeg";
import img9611 from "@/assets/img_9611.jpeg";
import img9612 from "@/assets/img_9612.jpeg";
import img9613 from "@/assets/img_9613.jpeg";
import img9614 from "@/assets/img_9614.jpeg";
import img9615 from "@/assets/img_9615.jpeg";
import img9616 from "@/assets/img_9616.jpeg";
import img9617 from "@/assets/img_9617.jpeg";
import img9618 from "@/assets/img_9618.jpeg";
import img9619 from "@/assets/img_9619.jpeg";
import img9620 from "@/assets/img_9620.jpeg";
import img9621 from "@/assets/img_9621.jpeg";
import img9622 from "@/assets/img_9622.jpeg";
import img9625 from "@/assets/img_9625.jpeg";
import heroAi from "@/assets/hero-ai.jpg";
import pickupCantiere from "@/assets/pickup-cantiere.jpg";
const heroImg = heroAi;
const pickupImg = pickupCantiere;
const workIntubamento = img9611;

const PHONE = "339 177 0275";
const PHONE_RAW = "3391770275";
const EMAIL = "thomasefrem2c@gmail.com";
const ADDRESS = "Viale Pedavena 9, 32032 Feltre BL";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TS Canne Fumarie — Costruzione, pulizia e intubamento camini a Pedavena, Feltre e Belluno" },
      {
        name: "description",
        content:
          "Canne fumarie sicure e certificate a Pedavena, Feltre e provincia di Belluno. Costruzione, manutenzione, intubamento inox, videoispezione e pulizia camini. Preventivo dopo sopralluogo. 5,0★ su Google.",
      },
      { name: "keywords", content: "canne fumarie Pedavena, pulizia camini Belluno, manutenzione canne fumarie Feltre, intubamento camino inox, videoispezione canne fumarie, costruzione camini certificati, spazzacamino Pedavena" },
      { property: "og:title", content: "TS Canne Fumarie — Camini sicuri e certificati a Belluno" },
      { property: "og:description", content: "Costruzione, intubamento inox, videoispezione e pulizia camini. Sopralluogo e preventivo dettagliato." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "TS Canne Fumarie",
          image: heroImg,
          telephone: "+39" + PHONE_RAW,
          email: EMAIL,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Viale Pedavena, 9",
            postalCode: "32032",
            addressLocality: "Feltre",
            addressRegion: "BL",
            addressCountry: "IT",
          },
          areaServed: ["Pedavena", "Feltre", "Belluno"],
          openingHours: "Mo-Fr 08:00-18:00",
          aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "55" },
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <WhyUs />
        <Safety />
        <Reviews />
        <Process />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}

/* ---------------- Header ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#servizi", label: "Servizi" },
    { href: "#lavori", label: "Lavori" },
    { href: "#perche", label: "Perché noi" },
    { href: "#recensioni", label: "Recensioni" },
    { href: "#preventivo", label: "Preventivo" },
    { href: "#contatti", label: "Contatti" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="container-x flex h-16 md:h-20 items-center justify-between gap-4">
        <a href="#top" className="font-display text-xl md:text-2xl font-bold tracking-tight" style={{ color: "var(--warm-white)" }}>
          TS Canne Fumarie
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-base font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-copper transition-colors">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:+39${PHONE_RAW}`} className="btn-primary hidden sm:inline-flex">
            <PhoneIcon /> Chiama ora
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-md hover:bg-muted" aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M6 18L18 6" : "M3 6h18M3 12h18M3 18h18"} /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-border bg-background">
          <div className="container-x py-3 flex flex-col gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 text-base font-medium border-b border-border/60 last:border-0">{l.label}</a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return <img src={logoAsset} alt="TS Canne Fumarie" className={className} />;
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Canna fumaria in acciaio inox installata su tetto alpino" className="w-full h-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, color-mix(in oklab, var(--anthracite) 88%, transparent) 0%, color-mix(in oklab, var(--anthracite) 70%, transparent) 45%, color-mix(in oklab, var(--anthracite) 30%, transparent) 100%)" }} />
      </div>
      <div className="absolute top-3 left-3 md:top-6 md:left-6 z-20">
        <img src={logoAsset} alt="TS Canne Fumarie" className="h-14 md:h-24 lg:h-32 w-auto object-contain" style={{ filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.6))" }} />
      </div>
      <div className="relative container-x pt-36 pb-24 md:py-36 lg:py-44 text-warm-white" style={{ color: "var(--warm-white)" }}>
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-base font-semibold uppercase tracking-wider" style={{ background: "color-mix(in oklab, var(--copper) 25%, transparent)", color: "oklch(0.95 0.05 60)", border: "1px solid color-mix(in oklab, var(--copper) 60%, transparent)" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--copper)" }} /> Pedavena · Feltre · Belluno
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-white">
            Canne fumarie sicure,<br />
            <span style={{ color: "oklch(0.85 0.12 55)" }}>certificate</span> e costruite a regola d'arte
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl" style={{ color: "oklch(0.92 0.01 70)" }}>
            Costruzione, manutenzione, intubamento, videoispezione e pulizia camini a Pedavena, Feltre e in provincia di Belluno.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:+39${PHONE_RAW}`} className="btn-primary">
              <PhoneIcon /> Chiama {PHONE}
            </a>
            <a href="#preventivo" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.5)", color: "white" }}>
              Richiedi un preventivo
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Badge icon="★" label="5,0 su Google" />
            <Badge icon="✓" label="55 recensioni verificate" />
            <Badge icon="📋" label="Preventivo dopo sopralluogo" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-base font-medium" style={{ background: "rgba(255,255,255,0.1)", color: "white", border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}>
      <span style={{ color: "oklch(0.85 0.15 55)" }}>{icon}</span> {label}
    </div>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section className="section-pad bg-secondary">
      <div className="container-x grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-elegant">
          <img src={pickupImg} alt="Pickup TS Canne Fumarie in cantiere con mezzi professionali" className="w-full h-full object-cover" loading="lazy" />
        </div>
        <div>
          <SectionHeader eyebrow="La nostra azienda" title="Sul campo, con professionalit&agrave;" subtitle="Mezzi e attrezzature dedicati per ogni tipo di intervento, dal cantiere alla tua casa." />
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            TS Canne Fumarie &egrave; presente sul territorio con mezzi all&apos;avanguardia e una squadra qualificata. Siamo attrezzati per affrontare ogni sfida, garantendo interventi sicuri e puntuali a Pedavena, Feltre e in tutta la provincia di Belluno.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-base font-medium border border-border bg-card">
              <span style={{ color: "var(--copper)" }}>🚛</span> Mezzi propri
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-base font-medium border border-border bg-card">
              <span style={{ color: "var(--copper)" }}>⏱️</span> Interventi rapidi
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-base font-medium border border-border bg-card">
              <span style={{ color: "var(--copper)" }}>🏔️</span> Territorio bellunese
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
const SERVICES = [
  { title: "Costruzione nuove canne fumarie", desc: "Progettazione e installazione di canne fumarie nuove, conformi alle normative vigenti.", icon: "🏗️" },
  { title: "Canne fumarie in muratura", desc: "Costruzione tradizionale in muratura, durevole ed esteticamente integrata.", icon: "🧱" },
  { title: "Canne fumarie inox doppia parete", desc: "Sistemi in acciaio inox a doppia parete isolata, alta efficienza e sicurezza.", icon: "🔧" },
  { title: "Camini certificati", desc: "Camini su misura per stufe, caminetti e caldaie, certificati per ogni esigenza.", icon: "🔥" },
  { title: "Messa in sicurezza camini", desc: "Verifica e adeguamento di camini esistenti per garantire sicurezza e tiraggio.", icon: "🛡️" },
  { title: "Intubamento inox certificato", desc: "Risanamento di canne fumarie esistenti con tubo in acciaio inox certificato.", icon: "⚙️" },
  { title: "Pulizia camini e canne fumarie", desc: "Pulizia professionale per prevenire incendi e garantire un tiraggio ottimale.", icon: "🧹" },
  { title: "Videoispezione canne fumarie", desc: "Ispezione interna con telecamera per individuare difetti, ostruzioni e crepe.", icon: "📹" },
  { title: "Sopralluogo e preventivo", desc: "Sopralluogo tecnico gratuito e preventivo dettagliato senza impegno.", icon: "📋" },
];

function Services() {
  return (
    <section id="servizi" className="section-pad bg-background">
      <div className="container-x">
        <SectionHeader eyebrow="I nostri servizi" title="Soluzioni complete per ogni canna fumaria" subtitle="Dall'installazione alla manutenzione: un unico interlocutore per la sicurezza del tuo camino." />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <article key={s.title} className="group p-7 rounded-xl bg-card border border-border hover:border-copper transition-all hover:shadow-[var(--shadow-card)]">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-5" style={{ background: "color-mix(in oklab, var(--copper) 12%, transparent)" }}>{s.icon}</div>
              <h3 className="text-[1.35rem] font-semibold mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, subtitle, light }: { eyebrow: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      <div className="text-base font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: "var(--copper)" }}>{eyebrow}</div>
      <h2 className={`text-3xl md:text-5xl font-semibold leading-tight ${light ? "text-white" : ""}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-lg ${light ? "" : "text-muted-foreground"}`} style={light ? { color: "oklch(0.88 0.01 70)" } : undefined}>{subtitle}</p>}
    </div>
  );
}

/* ---------------- Gallery ---------------- */
const GALLERY = [
  { src: img9618, alt: "Canna fumaria inox lucido su tetto con vista sulle Dolomiti" },
  { src: img9625, alt: "Tecnico TS Canne Fumarie al lavoro su un tetto al tramonto" },
  { src: img9609, alt: "Comignolo in rame su canna fumaria prefabbricata" },
  { src: img9610, alt: "Camino da esterno con canna fumaria coibentata" },
  { src: img9612, alt: "Comignolo in rame installato su tetto in coppi" },
  { src: img9611, alt: "Installazione canna fumaria inox con trabattello" },
  { src: img9613, alt: "Stufa in pietra ollare con scarico fumi a parete" },
  { src: img9617, alt: "Intervento di messa in sicurezza di vecchio comignolo" },
  { src: img9615, alt: "Canna fumaria coibentata di cucina a legna" },
  { src: img9616, alt: "Stufa a legna d'epoca con canna fumaria a parete" },
  { src: img9614, alt: "Comignoli tradizionali sui tetti del bellunese" },
  { src: img9620, alt: "Doppia canna fumaria inox su comignolo in mattoni" },
  { src: img9622, alt: "Canna fumaria inox lucido su tetto in coppi con vista montagne" },
  { src: img9621, alt: "Canna fumaria coibentata marrone su tetto in tegole" },
  { src: img9619, alt: "Installazione canna fumaria su caminetto a vista in cantiere" },
];

function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollBy = (d: number) => ref.current?.scrollBy({ left: d, behavior: "smooth" });
  useEffect(() => {
    if (!ref.current) return;
    const interval = setInterval(() => {
      const el = ref.current!;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 420, behavior: "smooth" });
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section id="lavori" className="section-pad bg-secondary">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHeader eyebrow="Lavori realizzati" title="Interventi eseguiti con cura artigianale" subtitle="Foto reali dei nostri lavori a Pedavena, Feltre e nel bellunese." />
          <div className="hidden md:flex gap-2">
            <button onClick={() => scrollBy(-420)} aria-label="Precedente" className="w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center text-xl hover:border-copper hover:text-copper transition-colors">‹</button>
            <button onClick={() => scrollBy(420)} aria-label="Successiva" className="w-11 h-11 rounded-full bg-card border border-border flex items-center justify-center text-xl hover:border-copper hover:text-copper transition-colors">›</button>
          </div>
        </div>
        <div ref={ref} className="mt-10 flex gap-4 overflow-x-auto pb-6 scroll-smooth snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {GALLERY.map((g, i) => (
            <figure key={i} className="relative shrink-0 snap-start overflow-hidden rounded-xl bg-card group w-[78vw] sm:w-[360px] md:w-[400px] aspect-[4/5]">
              <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white text-base font-medium" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)" }}>{g.alt}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-2 text-base text-muted-foreground text-center md:hidden">Scorri per vedere tutti i lavori →</p>
      </div>
    </section>
  );
}

/* ---------------- Why Us ---------------- */
function WhyUs() {
  const items = [
    { t: "Esperienza artigianale", d: "Anni di pratica sul campo nel bellunese, con conoscenza profonda delle tipologie di camini locali." },
    { t: "Materiali certificati", d: "Solo componenti e tubi in acciaio inox certificati a norma UNI EN 1856." },
    { t: "Sopralluogo dedicato", d: "Veniamo direttamente da te per valutare la situazione e proporre la soluzione migliore." },
    { t: "Preventivo trasparente", d: "Nessuna sorpresa: preventivo dettagliato voce per voce, senza costi nascosti." },
    { t: "Sicurezza prima di tutto", d: "Ogni intervento rispetta le normative di sicurezza per la prevenzione incendi." },
    { t: "Vicini al territorio", d: "Operiamo a Pedavena, Feltre e in tutta la provincia di Belluno con tempi rapidi." },
  ];
  return (
    <section id="perche" className="section-pad bg-background">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Perché sceglierci" title="Competenza tecnica e attenzione per ogni famiglia" subtitle="Un lavoro fatto bene è un investimento per la sicurezza della tua casa." />
          <div className="mt-8 p-6 rounded-xl border border-border bg-card flex items-center gap-5">
            <div className="text-5xl font-display font-bold" style={{ color: "var(--copper)" }}>5,0</div>
            <div>
              <div className="flex gap-0.5 text-lg" style={{ color: "var(--copper)" }}>★★★★★</div>
              <div className="text-base text-muted-foreground mt-1">su 55 recensioni Google</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {items.map((it, i) => (
            <div key={i} className="p-6 rounded-xl border border-border bg-card">
              <div className="w-9 h-9 rounded-full flex items-center justify-center mb-4 text-base font-bold" style={{ background: "var(--anthracite)", color: "var(--copper)" }}>{String(i + 1).padStart(2, "0")}</div>
              <h3 className="font-semibold text-lg mb-1.5">{it.t}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Safety / Intubamento ---------------- */
function Safety() {
  return (
    <section className="section-pad" style={{ background: "var(--anthracite)", color: "var(--warm-white)" }}>
      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative rounded-2xl overflow-hidden aspect-[4/5] order-2 lg:order-1">
          <img src={workIntubamento} alt="Intubamento canna fumaria con tubo inox certificato" loading="lazy" className="w-full h-full object-cover" style={{ transform: "rotate(-1.5deg) scale(1.05)" }} />
          <div className="absolute bottom-5 left-5 right-5 p-4 rounded-lg backdrop-blur-md" style={{ background: "rgba(0,0,0,0.55)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="text-base uppercase tracking-wider opacity-70">Certificato</div>
            <div className="font-semibold">Acciaio inox UNI EN 1856</div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="text-base font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: "var(--copper)" }}>Sicurezza & Certificazioni</div>
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-white">Messa in sicurezza e intubamento inox certificato</h2>
          <p className="mt-5 text-lg" style={{ color: "oklch(0.85 0.01 70)" }}>
            Le vecchie canne fumarie in muratura possono presentare crepe, infiltrazioni o tiraggio insufficiente. Con l'intubamento in acciaio inox certificato risaniamo la canna esistente garantendo sicurezza, efficienza e conformità normativa.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Tubo in acciaio inox certificato a norma UNI EN 1856",
              "Risanamento senza opere murarie invasive",
              "Miglior tiraggio e maggior rendimento del camino",
              "Riduzione del rischio di incendio canna fumaria",
              "Conformità alle normative vigenti",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-base" style={{ background: "var(--copper)", color: "white" }}>✓</span>
                <span style={{ color: "oklch(0.92 0.01 70)" }}>{t}</span>
              </li>
            ))}
          </ul>
          <a href="#preventivo" className="btn-primary mt-8">Richiedi un sopralluogo</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
const REVIEWS = [
  { name: "Erika Barchitta", time: "8 mesi fa", text: "Thomas è stato molto disponibile e chiaro. Ci ha aiutato a mettere a norma il camino per l'installazione della stufa a pellet." },
  { name: "Rosanna Pizzolotto", time: "8 mesi fa", text: "Ottimo lavoro per una nuova canna fumaria. Bel rapporto tra padre e figlio. Sono rimasta tanto contenta, grazie!" },
  { name: "Andrea Recalchi", time: "1 anno fa", text: "Ho sostituito una canna fumaria vetusta. Thomas ha saputo darmi soluzioni con competenza e professionalità. Consigliatissimo." },
  { name: "Sabrina Corso", time: "11 mesi fa", text: "Thomas ha rifatto completamente la canna fumaria della stube e della stufa a pellet. Tempi rapidissimi e si è occupato di tutto." },
  { name: "Edoardo Sartor", time: "1 anno fa", text: "Costruzione di una nuova canna fumaria e pulizia di un vecchio camino. Padre e figlio: non potrei essere più soddisfatto!" },
  { name: "Lorenzo Lucchetta", time: "1 anno fa", text: "Da anni mi rivolgo a questa ditta. Mi hanno costruito una canna fumaria nuova in rame a prezzi ragionevoli. Sempre precisi." },
  { name: "Marco Recalchi", time: "1 anno fa", text: "L'unico che è riuscito a risolvermi un problema sulla canna fumaria. Gli altri fumisti contattati non sapevano come fare." },
  { name: "Elisa Bortolas", time: "1 anno fa", text: "Il miglior spazzacamino che esista. Anni che mi appoggio a lui per stufa e camino. Veloce e pulito. Padre e figlio una garanzia." },
  { name: "Matteo Rizzello", time: "1 anno fa", text: "Ho chiamato per la pulizia e la messa a norma di una vecchia canna fumaria malandata. Lavoro perfetto e professionale." },
];

function Reviews() {
  const [showAll, setShowAll] = useState(false);
  return (
    <section id="recensioni" className="section-pad bg-background">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader eyebrow="Recensioni Google" title="Cosa dicono i nostri clienti" subtitle="55 recensioni verificate a 5 stelle su Google." />
          <div className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border">
            <div className="text-4xl font-display font-bold" style={{ color: "var(--copper)" }}>5,0</div>
            <div>
              <div className="flex gap-0.5" style={{ color: "var(--copper)" }}>★★★★★</div>
              <div className="text-base text-muted-foreground mt-0.5">55 recensioni</div>
            </div>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {ALL_REVIEWS.slice(0, showAll ? ALL_REVIEWS.length : 10).map((r, i) => (
            <article key={i} className="p-5 rounded-xl bg-card border border-border flex flex-col">
              <div className="flex gap-0.5 mb-3" style={{ color: "var(--copper)" }}>★★★★★</div>
              <p className="text-base leading-relaxed mb-5 flex-1">"{r.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-base" style={{ background: "var(--anthracite)", color: "var(--copper)" }}>{r.name[0]}</div>
                <div>
                  <div className="text-base font-semibold">{r.name}</div>
                  <div className="text-base text-muted-foreground">{r.time} · Google</div>
                </div>
              </div>
            </article>
          ))}
        </div>
        {ALL_REVIEWS.length > 10 && (
          <div className="mt-8 text-center">
            <button onClick={() => setShowAll((v) => !v)} className="btn-outline">
              {showAll ? "Mostra meno" : `Mostra tutte le ${ALL_REVIEWS.length} recensioni`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  const steps = [
    { n: "01", t: "Contatto", d: "Ci chiami o invii la richiesta tramite il form." },
    { n: "02", t: "Sopralluogo", d: "Veniamo a casa tua per valutare la situazione." },
    { n: "03", t: "Preventivo", d: "Ricevi un preventivo dettagliato e trasparente." },
    { n: "04", t: "Intervento", d: "Eseguiamo il lavoro con materiali certificati." },
    { n: "05", t: "Controllo finale", d: "Verifica e collaudo dell'impianto realizzato." },
  ];
  return (
    <section className="section-pad bg-secondary">
      <div className="container-x">
        <SectionHeader eyebrow="Come lavoriamo" title="Un processo chiaro, dal primo contatto al collaudo" />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="p-6 rounded-xl bg-card border border-border h-full">
                <div className="text-2xl font-display font-bold mb-3" style={{ color: "var(--copper)" }}>{s.n}</div>
                <h3 className="font-semibold mb-2">{s.t}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-px" style={{ background: "var(--copper)" }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Quote Form ---------------- */
const INTERVENTI = [
  "Messa a norma",
  "Costruzione canna fumaria",
];

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nome = (fd.get("nome") as string || "").trim();
    const telefono = (fd.get("telefono") as string || "").trim();
    const email = (fd.get("email") as string || "").trim();
    const comune = (fd.get("comune") as string || "").trim();
    const indirizzo = (fd.get("indirizzo") as string || "").trim();
    const intervento = (fd.get("intervento") as string || "").trim();
    const messaggio = (fd.get("messaggio") as string || "").trim();
    const privacy = fd.get("privacy");

    if (!nome || !telefono || !email || !comune || !indirizzo || !intervento || !privacy) {
      setError("Compila tutti i campi obbligatori e accetta la privacy.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Inserisci un indirizzo email valido.");
      return;
    }
    setError(null);

    const subject = `Richiesta preventivo — ${intervento}`;
    const body =
      `Nome e cognome: ${nome}\n` +
      `Telefono: ${telefono}\n` +
      `Email: ${email}\n` +
      `Comune: ${comune}\n` +
      `Indirizzo: ${indirizzo}\n` +
      `Tipo di intervento: ${intervento}\n\n` +
      `Messaggio:\n${messaggio || "(nessun messaggio)"}\n`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="preventivo" className="section-pad bg-background">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Richiedi un preventivo" title="Sopralluogo e preventivo dettagliato" subtitle="Compila il modulo: ti ricontattiamo al pi&ugrave; presto per organizzare il sopralluogo gratuito." />
          <div className="mt-8 space-y-4">
            <ContactRow icon="📞" label="Telefono" value={PHONE} href={`tel:+39${PHONE_RAW}`} />
            <ContactRow icon="✉️" label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
            <ContactRow icon="📍" label="Sede" value={ADDRESS} />
            <ContactRow icon="🕐" label="Orari" value="Lun-Ven 8:00-18:00 · Sab-Dom chiuso" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-2xl bg-card border border-border space-y-5" style={{ boxShadow: "var(--shadow-elegant)" }}>
            <div className="grid md:grid-cols-2 gap-4">
              <Field name="nome" label="Nome e cognome *" placeholder="Mario Rossi" required />
              <Field name="telefono" label="Telefono *" placeholder="333 1234567" type="tel" required />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Field name="email" label="Email *" placeholder="mario@email.it" type="email" required />
              <Field name="comune" label="Comune *" placeholder="Feltre" required />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Field name="indirizzo" label="Indirizzo *" placeholder="Via / Viale, n. civico" required />
              <div>
                <label className="block text-base font-medium mb-1.5">Tipo di intervento *</label>
                <select name="intervento" required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring text-base">
                  <option value="">Seleziona...</option>
                  {INTERVENTI.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-base font-medium mb-1.5">Messaggio</label>
              <textarea name="messaggio" rows={4} placeholder="Descrivi brevemente la tua esigenza..." className="w-full px-4 py-2.5 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring text-base resize-none" />
            </div>
            <label className="flex items-start gap-3 text-base">
              <input type="checkbox" name="privacy" required className="mt-1 w-4 h-4 accent-[var(--copper)]" />
              <span className="text-muted-foreground">Ho letto e accetto il trattamento dei dati personali secondo le finalità indicate nella privacy policy. *</span>
            </label>

            {error && <div className="p-3 rounded-lg text-base" style={{ background: "color-mix(in oklab, var(--destructive) 12%, transparent)", color: "var(--destructive)" }}>{error}</div>}
            {sent && <div className="p-3 rounded-lg text-base" style={{ background: "color-mix(in oklab, var(--copper) 14%, transparent)", color: "var(--copper)" }}>Richiesta inviata correttamente. Verrai ricontattato al più presto.</div>}

            <button type="submit" className="btn-primary w-full md:w-auto">Invia richiesta preventivo</button>
            <p className="text-base text-muted-foreground">* campi obbligatori</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", placeholder, required }: { name: string; label: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-base font-medium mb-1.5">{label}</label>
      <input name={name} type={type} placeholder={placeholder} required={required} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring text-base" />
    </div>
  );
}

function ContactRow({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover:border-copper transition-colors">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0" style={{ background: "color-mix(in oklab, var(--copper) 12%, transparent)" }}>{icon}</div>
      <div>
        <div className="text-base uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-semibold mt-0.5">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}

/* ---------------- Contact / Map ---------------- */
function Contact() {
  return (
    <section id="contatti" className="section-pad bg-secondary">
      <div className="container-x">
        <SectionHeader eyebrow="Dove siamo" title="Feltre, nel cuore del bellunese" subtitle="Operiamo a Feltre, Pedavena, Belluno e in tutta la provincia." />
        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-border bg-card aspect-[4/3] lg:aspect-auto min-h-[400px]">
            <iframe
              title="Mappa TS Canne Fumarie"
              src="https://www.google.com/maps?q=Viale+Pedavena+9,+32032+Feltre+BL&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="lg:col-span-2 p-8 rounded-2xl bg-card border border-border flex flex-col">
            <h3 className="text-2xl font-semibold mb-1">TS Canne Fumarie</h3>
            <p className="text-base text-muted-foreground mb-6">Costruzione e manutenzione canne fumarie</p>
            <dl className="space-y-4 text-base">
              <div>
                <dt className="text-base uppercase tracking-wider text-muted-foreground mb-1">Indirizzo</dt>
                <dd className="font-medium">{ADDRESS}</dd>
              </div>
              <div>
                <dt className="text-base uppercase tracking-wider text-muted-foreground mb-1">Telefono</dt>
                <dd><a href={`tel:+39${PHONE_RAW}`} className="font-medium hover:text-copper">{PHONE}</a></dd>
              </div>
              <div>
                <dt className="text-base uppercase tracking-wider text-muted-foreground mb-1">Email</dt>
                <dd><a href={`mailto:${EMAIL}`} className="font-medium hover:text-copper break-all">{EMAIL}</a></dd>
              </div>
              <div>
                <dt className="text-base uppercase tracking-wider text-muted-foreground mb-1">Orari</dt>
                <dd className="font-medium">Lun-Ven 8:00-18:00<br />Sab-Dom chiuso</dd>
              </div>
              <div>
                <dt className="text-base uppercase tracking-wider text-muted-foreground mb-1">Zona servita</dt>
                <dd className="font-medium">Pedavena · Feltre · Belluno e provincia</dd>
              </div>
            </dl>
            <div className="mt-auto pt-6 flex flex-col gap-2">
              <a href={`tel:+39${PHONE_RAW}`} className="btn-primary"><PhoneIcon /> Chiama ora</a>
              <a href={`https://wa.me/39${PHONE_RAW}`} target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer style={{ background: "var(--anthracite)", color: "oklch(0.85 0.01 70)" }}>
      <div className="container-x py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo className="h-14 w-auto mb-4" />
            <p className="text-base max-w-md leading-relaxed">
              Costruzione, manutenzione, intubamento, videoispezione e pulizia di camini e canne fumarie a Pedavena, Feltre e in provincia di Belluno.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-base uppercase tracking-wider">Contatti</h4>
            <ul className="space-y-2 text-base">
              <li><a href={`tel:+39${PHONE_RAW}`} className="hover:text-white">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-white break-all">{EMAIL}</a></li>
              <li>{ADDRESS}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-base uppercase tracking-wider">Servizi</h4>
            <ul className="space-y-2 text-base">
              <li>Costruzione canne fumarie</li>
              <li>Intubamento inox</li>
              <li>Pulizia camini</li>
              <li>Videoispezione</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between gap-3 text-base" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <div>© {new Date().getFullYear()} TS Canne Fumarie — Tutti i diritti riservati</div>
          <div>P.IVA da inserire</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Mobile call bar ---------------- */
function MobileCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 border-t border-border flex gap-2" style={{ background: "rgba(10,10,12,0.95)", backdropFilter: "blur(8px)" }}>
      <a href={`tel:+39${PHONE_RAW}`} className="btn-primary flex-1"><PhoneIcon /> Chiama</a>
      <a href={`https://wa.me/39${PHONE_RAW}`} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1">WhatsApp</a>
    </div>
  );
}

/* ---------------- Icons ---------------- */
function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
