"use client";

export default function Page() {
  return (
    <main className="min-h-screen">
      {/* ── Top bar ── */}
      <header className="border-b border-slate-700/10 bg-cream/85 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-pool grid place-items-center">
              <DropIcon className="w-5 h-5 text-cream" />
            </div>
            <div>
              <div className="font-display font-bold text-slate-900 text-base leading-tight">Ryan&apos;s Pool Cleaning</div>
              <div className="text-[0.65rem] text-slate-500 uppercase tracking-widest leading-tight">&amp; Pressure Washing</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-700">
            <a href="#services" className="hover:text-pool-800 transition">Services</a>
            <a href="#about" className="hover:text-pool-800 transition">About</a>
            <a href="#contact" className="hover:text-pool-800 transition">Quote</a>
          </nav>
          <a
            href="tel:+13526787901"
            className="btn-pool bg-pool text-white px-4 py-2 text-sm font-semibold tracking-wide"
          >
            (352) 678-7901
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-cream to-pool/8">
        <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-pool/10 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-sand/30 blur-3xl" aria-hidden="true" />

        <div className="relative max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-20 md:pb-28 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <div className="anim-settle eyebrow" style={{ ['--anim-delay' as any]: '0ms' }}>
              Spring Hill · Hernando · Pasco
            </div>
            <h1 className="anim-settle mt-5 font-display font-extrabold text-slate-900 text-5xl md:text-6xl leading-[1.02] tracking-tight"
                style={{ ['--anim-delay' as any]: '120ms' }}>
              Pool service that <span className="text-pool-700">shows up</span><br />
              when it says it will.
            </h1>
            <p className="anim-settle mt-7 max-w-xl text-slate-500 text-lg leading-relaxed"
               style={{ ['--anim-delay' as any]: '260ms' }}>
              Weekly pool maintenance and pressure washing across Hernando and
              Pasco counties. Family operation — Ryan and his daughter. The
              kind of pool guy you don&apos;t have to chase down.
            </p>
            <div className="anim-settle mt-8 flex flex-wrap gap-3"
                 style={{ ['--anim-delay' as any]: '400ms' }}>
              <a href="tel:+13526787901" className="btn-pool bg-pool text-white px-6 py-3.5 font-semibold tracking-wide">
                Call (352) 678-7901
              </a>
              <a href="#contact" className="btn-sand bg-cream-200 text-slate-900 px-6 py-3.5 font-semibold tracking-wide border border-slate-700/15">
                Request a Quote
              </a>
            </div>
          </div>

          <div className="md:col-span-5 anim-settle relative" style={{ ['--anim-delay' as any]: '500ms' }}>
            <div className="photo-card h-[420px]">
              <RyanPoolHero />
            </div>
            {/* Droplets */}
            <span className="droplet" style={{ top: '-4px', left: '20%', animationDelay: '0s' }} />
            <span className="droplet" style={{ top: '-4px', left: '40%', animationDelay: '0.6s' }} />
            <span className="droplet" style={{ top: '-4px', left: '60%', animationDelay: '1.2s' }} />
            <span className="droplet" style={{ top: '-4px', left: '78%', animationDelay: '1.8s' }} />
          </div>
        </div>

        {/* SVG wave bottom */}
        <svg className="block w-full h-12 -mb-1" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path className="wave-1" d="M0 30 Q 360 0 720 30 T 1440 30 V60 H0 Z" fill="rgba(62,136,181,0.12)" />
          <path className="wave-2" d="M0 40 Q 360 12 720 40 T 1440 40 V60 H0 Z" fill="rgba(62,136,181,0.22)" />
        </svg>
      </section>

      {/* ── Services ── */}
      <section id="services" className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div data-reveal className="eyebrow">What I Do</div>
          <h2 data-reveal className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-slate-900 max-w-2xl">
            Pool service. And the patio that goes with it.
          </h2>
          <div data-reveal className="mt-8 h-1 w-20 bg-pool rounded-full" />

          <div className="mt-12 grid md:grid-cols-2 gap-10">
            {/* Pool */}
            <div data-reveal>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-pool/15 grid place-items-center">
                  <WaterIcon className="w-5 h-5 text-pool-800" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900">Pool Service</h3>
              </div>
              <ul className="mt-6 space-y-1">
                {['Weekly pool maintenance', 'Water chemistry & balancing', 'Skimming · brushing · vacuuming', 'Equipment checks'].map((s) => (
                  <li key={s} className="svc-row py-3 px-3 flex items-center gap-3 hairline first:border-t-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-pool" />
                    <span className="text-slate-700">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pressure washing */}
            <div data-reveal style={{ ['--reveal-delay' as any]: '120ms' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-sand/40 grid place-items-center">
                  <SprayIcon className="w-5 h-5 text-sand-700" />
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-900">Pressure Washing</h3>
              </div>
              <ul className="mt-6 space-y-1">
                {['Pool decks & patios', 'Driveways & sidewalks', 'House exteriors', 'Fences & roofs'].map((s) => (
                  <li key={s} className="svc-row py-3 px-3 flex items-center gap-3 hairline first:border-t-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-sand-700" />
                    <span className="text-slate-700">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reliable is the whole point ── */}
      <section id="about" className="bg-pool-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 shimmer-band opacity-30" aria-hidden="true" />
        <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-24 text-center">
          <div data-reveal className="eyebrow !text-pool-300">Why I started this</div>
          <h2 data-reveal className="mt-4 font-display font-extrabold text-4xl md:text-5xl text-white leading-tight">
            Reliable is the whole point.
          </h2>
          <p data-reveal className="mt-7 text-white/85 text-lg leading-relaxed max-w-2xl mx-auto">
            Nobody wants to wait around all day for their pool guy only to have
            him not show up. That&apos;s why I built this — to be the reliable one.
            Weekly visits, on the schedule we agree to.
          </p>
          <div data-reveal style={{ ['--reveal-delay' as any]: '180ms' }} className="mt-8 text-pool-300 text-sm tracking-widest uppercase">
            — Ryan
          </div>
        </div>
      </section>

      {/* ── Ryan and his daughter ── */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <div data-reveal className="eyebrow">Family Operation</div>
            <h2 data-reveal className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-slate-900 leading-tight">
              Ryan and his daughter.
            </h2>
            <p data-reveal className="mt-6 text-slate-500 leading-relaxed max-w-lg text-lg">
              Customers know us by name — Ryan and his daughter, on the same
              schedule, every week. It&apos;s a small operation and that&apos;s the
              point. You always know who&apos;s coming.
            </p>
          </div>
          <div data-reveal className="md:col-span-5 h-72">
            <RyanDeckScene />
          </div>
        </div>
      </section>

      {/* ── Service Area ── */}
      <section className="bg-cream-200/60">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <div data-reveal className="eyebrow">Service Area</div>
            <h2 data-reveal className="mt-3 font-display font-extrabold text-4xl text-slate-900">
              Hernando &amp; Pasco County.
            </h2>
            <p data-reveal className="mt-5 text-slate-500 leading-relaxed max-w-md">
              Spring Hill, Brooksville, Hudson, New Port Richey, and the
              surrounding neighborhoods.
            </p>
          </div>
          <div data-reveal className="md:col-span-7 h-72 rounded-xl border border-slate-700/15 relative overflow-hidden bg-cream-200">
            <iframe
              src="https://maps.google.com/maps?q=Spring+Hill,+FL&z=10&output=embed"
              className="block w-full h-full"
              style={{ border: 0, filter: 'saturate(0.85) contrast(0.95)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ryan's Pool Cleaning service area — Hernando & Pasco counties, FL"
            />
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="bg-pool-800 text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-24">
          <div data-reveal className="eyebrow !text-pool-300">Get a Quote</div>
          <h2 data-reveal className="mt-3 font-display font-extrabold text-4xl md:text-5xl text-white">
            Tell me about your pool — or your driveway.
          </h2>
          <p data-reveal className="mt-3 text-white/80 max-w-xl">
            Text or call for the fastest response — <a href="tel:+13526787901" className="underline decoration-pool-300 underline-offset-4">(352) 678-7901</a>.
          </p>

          <form onSubmit={(e) => e.preventDefault()} data-reveal className="mt-10 grid md:grid-cols-2 gap-4">
            <input className="field" placeholder="Name" />
            <input className="field" placeholder="Phone" />
            <input className="field md:col-span-2" placeholder="Address" />
            <select className="field md:col-span-2">
              <option>What do you need?</option>
              <option>Pool service (weekly)</option>
              <option>Pressure washing</option>
              <option>Both</option>
              <option>Something else</option>
            </select>
            <textarea rows={4} className="field md:col-span-2" placeholder="Notes — pool size, surfaces to wash, etc." />
            <button type="submit" className="btn-pool md:col-span-2 mt-1 bg-white text-pool-800 px-6 py-3.5 font-semibold tracking-wide">
              Request Quote
            </button>
          </form>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-cream-200/60 border-t border-slate-700/10">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-3 md:gap-6 md:items-center justify-between text-sm text-slate-500">
          <div className="font-display font-semibold text-slate-900">
            Ryan&apos;s Pool Cleaning &amp; Pressure Washing · Spring Hill, FL
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="tel:+13526787901" className="hover:text-pool-800">(352) 678-7901</a>
            <a href="mailto:ryanspcandpw@gmail.com" className="hover:text-pool-800">ryanspcandpw@gmail.com</a>
            <span>Family owned</span>
          </div>
          <div className="text-xs text-slate-300">
            © {new Date().getFullYear()} · WebSuite Digital
          </div>
        </div>
      </footer>
    </main>
  );
}

/**
 * Hero illustration: a clean pool surface with sun sparkles and a brush.
 * Pool blue palette + sand accent.
 */
function RyanPoolHero() {
  return (
    <svg
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
      className="block w-full h-full"
      role="img"
      aria-label="A clean pool maintained on a weekly schedule"
    >
      <defs>
        <linearGradient id="ry-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#7AB1D1" />
          <stop offset="60%" stopColor="#3E88B5" />
          <stop offset="100%" stopColor="#2A6587" />
        </linearGradient>
        <linearGradient id="ry-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E9E2CC" />
          <stop offset="100%" stopColor="#C9B796" />
        </linearGradient>
        <radialGradient id="ry-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#F7F8F9" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F7F8F9" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sand deck */}
      <rect width="600" height="60" fill="url(#ry-deck)" />
      {/* deck joints */}
      <line x1="0" y1="20" x2="600" y2="20" stroke="rgba(43,58,71,0.15)" strokeWidth="1" />
      <line x1="0" y1="40" x2="600" y2="40" stroke="rgba(43,58,71,0.15)" strokeWidth="1" />

      {/* pool edge */}
      <rect x="0" y="55" width="600" height="8" fill="#2B3A47" opacity="0.4" />

      {/* water */}
      <rect x="0" y="63" width="600" height="357" fill="url(#ry-water)" />

      {/* sun glare */}
      <ellipse cx="430" cy="180" rx="160" ry="80" fill="url(#ry-sun)" />

      {/* sparkles */}
      <g fill="#F7F8F9" opacity="0.85">
        <circle cx="380" cy="160" r="2.5" />
        <circle cx="420" cy="190" r="3" />
        <circle cx="470" cy="170" r="2" />
        <circle cx="450" cy="220" r="2.5" />
        <circle cx="500" cy="195" r="2" />
        <circle cx="350" cy="200" r="1.5" />
        <path d="M 410 150 L 411 154 L 415 155 L 411 156 L 410 160 L 409 156 L 405 155 L 409 154 Z" />
        <path d="M 480 230 L 481 233 L 484 234 L 481 235 L 480 238 L 479 235 L 476 234 L 479 233 Z" />
      </g>

      {/* ripple lines */}
      <g stroke="#F7F8F9" fill="none" opacity="0.3" strokeWidth="1.2">
        <path d="M 80 110 Q 130 105 180 110 Q 230 115 280 110" />
        <path d="M 50 160 Q 120 155 200 160 Q 280 165 350 160" />
        <path d="M 100 240 Q 180 235 260 240 Q 340 245 420 240" />
        <path d="M 80 310 Q 200 305 320 310 Q 440 315 540 310" />
        <path d="M 40 370 Q 160 365 280 370 Q 400 375 520 370" />
      </g>

      {/* TELESCOPIC POOL BRUSH leaning in from the left */}
      <g>
        {/* pole */}
        <line x1="40" y1="40" x2="280" y2="280" stroke="#586675" strokeWidth="5" strokeLinecap="round" />
        <line x1="42" y1="40" x2="282" y2="280" stroke="#8A95A3" strokeWidth="1.5" />
        {/* brush head — at the water */}
        <g transform="translate(280, 280) rotate(-45)">
          <rect x="-30" y="-6" width="60" height="14" rx="3" fill="#2B3A47" />
          {/* bristles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={-28 + i * 5} y1="8" x2={-28 + i * 5} y2="22" stroke="#586675" strokeWidth="1.5" />
          ))}
        </g>
      </g>

      {/* a few mosaic tiles at pool bottom edge — premium touch */}
      <g transform="translate(0, 405)">
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={i * 26} y="0" width="22" height="12" fill={i % 3 === 0 ? '#347597' : i % 3 === 1 ? '#3E88B5' : '#7AB1D1'} opacity="0.85" />
        ))}
      </g>
    </svg>
  );
}

/**
 * "Ryan and his daughter" scene illustration: clean pool deck with two folded chairs.
 * Suggests a freshly-pressure-washed deck without showing people.
 */
function RyanDeckScene() {
  return (
    <svg viewBox="0 0 400 288" preserveAspectRatio="xMidYMid slice" className="block w-full h-full rounded-xl" role="img" aria-label="A freshly pressure-washed pool deck">
      <defs>
        <linearGradient id="rd-deck-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="#F1ECDE" />
          <stop offset="55%" stopColor="#E9E2CC" />
          <stop offset="100%" stopColor="#D7CBA8" />
        </linearGradient>
        <linearGradient id="rd-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3E88B5" />
          <stop offset="100%" stopColor="#2A6587" />
        </linearGradient>
      </defs>

      <rect width="400" height="288" fill="url(#rd-deck-bg)" />

      {/* pool */}
      <rect x="0" y="100" width="400" height="80" rx="2" fill="url(#rd-pool)" />
      {/* pool edge tile band */}
      <rect x="0" y="100" width="400" height="6" fill="#7AB1D1" />
      <rect x="0" y="174" width="400" height="6" fill="#2A6587" opacity="0.5" />
      {/* ripples */}
      <path d="M 30 140 Q 90 135 150 140 Q 210 145 270 140" stroke="#F7F8F9" strokeWidth="0.8" fill="none" opacity="0.4" />
      <path d="M 60 160 Q 140 155 220 160 Q 300 165 380 160" stroke="#F7F8F9" strokeWidth="0.8" fill="none" opacity="0.3" />

      {/* deck joints */}
      <g stroke="rgba(43,58,71,0.12)" strokeWidth="0.8">
        <line x1="0" y1="40" x2="400" y2="40" />
        <line x1="0" y1="70" x2="400" y2="70" />
        <line x1="0" y1="220" x2="400" y2="220" />
        <line x1="0" y1="250" x2="400" y2="250" />
      </g>

      {/* two folded loungers — suggests family use without people */}
      <g transform="translate(70, 200)">
        <rect x="0" y="20" width="80" height="6" rx="2" fill="#586675" />
        <rect x="0" y="0" width="80" height="22" rx="2" fill="#7AB1D1" />
        <rect x="3" y="3" width="74" height="16" rx="1" fill="#A4D0E5" />
        {/* legs */}
        <line x1="6" y1="26" x2="6" y2="40" stroke="#586675" strokeWidth="2" />
        <line x1="74" y1="26" x2="74" y2="40" stroke="#586675" strokeWidth="2" />
      </g>
      <g transform="translate(240, 210)">
        <rect x="0" y="20" width="80" height="6" rx="2" fill="#586675" />
        <rect x="0" y="0" width="80" height="22" rx="2" fill="#7AB1D1" />
        <rect x="3" y="3" width="74" height="16" rx="1" fill="#A4D0E5" />
        <line x1="6" y1="26" x2="6" y2="40" stroke="#586675" strokeWidth="2" />
        <line x1="74" y1="26" x2="74" y2="40" stroke="#586675" strokeWidth="2" />
      </g>

      {/* small potted palm */}
      <g transform="translate(195, 218)">
        <rect x="-8" y="0" width="16" height="14" rx="1" fill="#A8956E" />
        <path d="M0 0 Q -1 -10 -8 -15" stroke="#1F3D2B" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M0 0 Q  1 -10  8 -15" stroke="#1F3D2B" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M0 0 Q -4 -16  0 -22" stroke="#1F3D2B" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M0 0 Q  4 -16 -2 -22" stroke="#1F3D2B" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function DropIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3c2 4 6 7 6 11a6 6 0 11-12 0c0-4 4-7 6-11z" />
    </svg>
  );
}

function WaterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 14c3-2 6-2 9 0s6 2 9 0" />
      <path d="M3 18c3-2 6-2 9 0s6 2 9 0" />
      <path d="M12 3v6" />
      <path d="M9 6l3 3 3-3" />
    </svg>
  );
}

function SprayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 4h6v6H7z" />
      <path d="M10 4V2" />
      <path d="M9 10v3a3 3 0 003 3h4a3 3 0 013 3v3" />
      <path d="M14 7l3-1M14 10l3 0M14 13l3 1" />
    </svg>
  );
}
