import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Car,
  Sparkles,
  SprayCan,
  ShieldCheck,
  Phone,
  MessageSquare,
  X,
  Clock,
  MapPin,
  Instagram,
  CheckCircle2,
  Star,
} from "lucide-react";

// === Brand/Contact Settings ===
const BRAND = "Morenos Auto Details";
const PHONE = "(541)-801-1584"; // requested phone number
const CITY = "Albany & Lebanon, Oregon"; // requested coverage areas
const EMAIL = "morenosautodetails@gmail.com"; // send bookings here

// === Theme (for more dynamic, engaging feel) ===
// Note: Tailwind classes must be static strings, so we wire colors via utility classes below.
const GRADIENT_BG = "bg-gradient-to-b from-sky-50 via-white to-white"; // fresh/trust (blue) with clean white
const PRIMARY_BTN = "bg-sky-700 hover:bg-sky-800 text-white"; // trust, reliability
const ACCENT_BADGE = "bg-emerald-600 text-white"; // freshness/cleanliness accent
const CARD_RING = "ring-1 ring-black/5 shadow-sm";

// ================= Assistant Logic (extracted for reuse + tests) =================
export function assistantReply(userText: string): string {
  const t = (userText || "").toLowerCase();
  const responses: { test: (s: string) => boolean; text: string }[] = [
    {
      test: (s) => /(hour|open|close)/.test(s),
      text: "We’re open Mon–Sat 8am–6pm and Sundays by appointment.",
    },
    {
      // Updated pricing copy to reflect removed ceramic package
      test: (s) => /(price|cost|how much)/.test(s),
      text: "Ballparks: Express Wash $79, Full Interior $169, Premium Wash $259. Size/condition may adjust. Want a tailored quote?",
    },
    {
      test: (s) => /(interior|shampoo|steam|carpet)/.test(s),
      text: "Full Interior includes deep carpet wash, pet hair removal, leather clean & condition, plus optional de‑odor treatment.",
    },
    {
      test: (s) => /(wash|exterior|wax|sealant|finish)/.test(s),
      text: "Premium Wash: touch‑safe wash, wheels & tires, premium finish, and wax coating for added protection.",
    },
    {
      test: (s) => /(book|schedule|appointment|availability|tomorrow|today)/.test(s),
      text: `I can pencil you in now. Drop your name, vehicle (year/make/model), and preferred date/time—or call ${PHONE}.`,
    },
    {
      test: (s) => /(where|location|shop|mobile|city)/.test(s),
      text: `We’re mobile across ${CITY}.`,
    },
    {
      test: (s) => /(contact|phone|number|call|email)/.test(s),
      text: `You can call or text ${PHONE}, or email ${EMAIL}.`,
    },
  ];
  const hit = responses.find((r) => r.test(t));
  if (hit) return hit.text;
  return `Got it! Want a quick quote? Share your name, vehicle (year/make/model), and a couple photos when you book below. I’ll estimate time & price.`;
}

// ================= Component =================
export default function MorenosAutoDetails() {
  const [chatOpen, setChatOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement | null>(null);
  const pricingRef = useRef<HTMLDivElement | null>(null);
  const bookingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = `${BRAND} — Premium Mobile Car Detailing`;
    }
  }, []);

  return (
    <div className={`min-h-screen text-neutral-900 ${GRADIENT_BG}`}>
      <Navbar onBookClick={() => bookingRef.current?.scrollIntoView({ behavior: "smooth" })} />
      <Hero
        onQuoteClick={() => pricingRef.current?.scrollIntoView({ behavior: "smooth" })}
        onCallClick={() => (window.location.href = `tel:${PHONE.replace(/[^\d+]/g, "")}`)}
      />

      <SectionWrapper>
        <About />
      </SectionWrapper>

      <SectionWrapper innerRef={servicesRef} id="services">
        <Services />
      </SectionWrapper>

      <SectionWrapper innerRef={pricingRef} id="pricing">
        <Pricing />
      </SectionWrapper>

      {/* Gallery removed as requested */}

      <SectionWrapper id="testimonials">
        <Testimonials />
      </SectionWrapper>

      <SectionWrapper innerRef={bookingRef} id="booking">
        <Booking />
      </SectionWrapper>

      <Footer />

      {/* Chat widget (fixed) */}
      <ChatWidget open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}

// ================= Components =================
function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const links = [
    { href: "#services", label: "Services" },
    { href: "#pricing", label: "Packages" },
    // Gallery link removed
    { href: "#testimonials", label: "Reviews" },
  ];
  return (
    <div className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className={`p-2 rounded-xl ${ACCENT_BADGE}`}>
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-semibold tracking-tight">{BRAND}</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-neutral-700 hover:text-neutral-900">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl px-3 py-2 border border-neutral-300 text-sm hover:bg-neutral-100"
          >
            <Phone className="w-4 h-4" /> Call
          </a>
          <button
            onClick={onBookClick}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 ${PRIMARY_BTN} text-sm shadow-sm`}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

function Hero({ onQuoteClick, onCallClick }: { onQuoteClick: () => void; onCallClick: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(14,165,233,0.15),transparent)]" />
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Elevate your ride with a mirror‑like finish.
          </motion.h1>
          <p className="mt-4 text-neutral-700 md:text-lg">
            {BRAND} delivers meticulous interior & exterior detailing, paint decontamination,
            and protective finishes. Mobile service across {CITY}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onQuoteClick} className={`rounded-2xl px-5 py-3 ${PRIMARY_BTN} shadow`}>
              Get a Free Quote
            </button>
            <button
              onClick={onCallClick}
              className="rounded-2xl px-5 py-3 border border-neutral-300 hover:bg-neutral-100 inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call {PHONE}
            </button>
          </div>
          <div className="mt-6 flex items-center gap-5 text-sm text-neutral-600">
            <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4"/> Mon–Sat 8AM–6PM</span>
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4"/> {CITY}</span>
            <span className="inline-flex items-center gap-2"><Star className="w-4 h-4"/> 5‑Star Service</span>
          </div>
        </div>
        {/* Image block removed per request (no stock images) */}
      </div>
    </section>
  );
}

function SectionWrapper({ children, innerRef, id }: { children: React.ReactNode; innerRef?: any; id?: string }) {
  return (
    <section ref={innerRef} id={id} className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">{children}</div>
    </section>
  );
}

function About() {
  const items = [
    {
      icon: <Car className="w-5 h-5" />,
      title: "Detail‑obsessed",
      text: "We treat every vehicle like a showpiece—soft wash, two‑bucket method, and safe drying.",
    },
    {
      icon: <SprayCan className="w-5 h-5" />,
      title: "Premium products",
      text: "pH‑balanced cleaners, high‑grade sealants, and interior protection built to last.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Insured & reliable",
      text: "Fully insured, punctual, and professional. Satisfaction guaranteed.",
    },
  ];
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {items.map((it) => (
        <div key={it.title} className={`rounded-3xl border border-neutral-200 p-6 bg-white ${CARD_RING}`}>
          <div className={`w-10 h-10 rounded-xl ${ACCENT_BADGE} flex items-center justify-center`}>
            {it.icon}
          </div>
          <h3 className="mt-4 font-semibold">{it.title}</h3>
          <p className="text-neutral-600 text-sm mt-1">{it.text}</p>
        </div>
      ))}
    </div>
  );
}

function Services() {
  // Removed 1‑Year Ceramic; adjusted Full Detail time
  const services = [
    {
      icon: <Sparkles className="w-5 h-5" />, title: "Exterior Wash & Gloss", desc: "Foam pre‑soak, hand wash, sealant.", time: "1.5–2.5 hrs",
    },
    {
      icon: <SprayCan className="w-5 h-5" />, title: "Interior Deep Clean", desc: "Deep carpet wash, leather cleanse & condition.", time: "2–3 hrs",
    },
    {
      icon: <Car className="w-5 h-5" />, title: "Full Detail", desc: "Inside & out reset—best value for neglected vehicles.", time: "3–4.5 hrs",
    },
  ];
  return (
    <div>
      <SectionHeader kicker="Services" title="What we do best" subtitle="From quick refreshes to full restorations, we have a package for every car and every budget." />
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className={`rounded-3xl border border-neutral-200 bg-white p-6 ${CARD_RING} flex flex-col hover:-translate-y-0.5 transition-transform`}>
            <div className={`w-10 h-10 rounded-xl ${ACCENT_BADGE} flex items-center justify-center`}>{s.icon}</div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="text-sm text-neutral-600 mt-1 flex-1">{s.desc}</p>
            <div className="mt-4 text-xs text-neutral-500">Typical time: {s.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pricing() {
  // Renamed Full Detail -> Premium Wash; removed 1‑Year Ceramic; changed bullets
  const tiers = [
    {
      name: "Express Wash",
      price: "$79",
      desc: "Touch‑safe wash • Wheel & tire clean • Quick interior tidy",
      bullets: ["Foam pre‑wash", "Hand wash", "Tire shine", "Interior vacuum & wipe"],
    },
    {
      name: "Full Interior",
      price: "$169",
      desc: "Thorough interior reset for daily drivers and family cars.",
      bullets: ["Deep carpet wash", "Pet hair removal", "Leather clean & condition", "De‑odor treatment"],
    },
    {
      name: "Premium Wash",
      price: "$259",
      desc: "Complete exterior refresh with extra protection.",
      bullets: ["Touch‑safe wash", "Wheel faces & barrels", "Premium finish", "Wax coating"],
    },
  ];
  return (
    <div>
      <SectionHeader kicker="Packages" title="Transparent packages" subtitle="Final quotes depend on size & condition. Ask the AI assistant for a fast estimate." />
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {tiers.map((t, i) => (
          <div key={t.name} className={`rounded-3xl border ${i === 1 ? "border-sky-700" : "border-neutral-200"} bg-white p-6 ${CARD_RING}`}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold">{t.name}</h3>
              <span className="text-xl font-bold">{t.price}</span>
            </div>
            <p className="text-sm text-neutral-600 mt-1">{t.desc}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {t.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> <span>{b}</span></li>
              ))}
            </ul>
            <a href="#booking" className={`mt-5 inline-flex w-full justify-center rounded-xl ${PRIMARY_BTN} py-2.5 text-sm`}>
              Book this
            </a>
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-500 mt-4">*SUVs, trucks, excessive dirt, and pet hair may add to the price. We’ll confirm before work begins.</p>
    </div>
  );
}

function Testimonials() {
  const reviews = [
    { name: "J. Ramirez", text: "Absolutely spotless. Interior smells brand new and the paint is buttery smooth." },
    { name: "K. Nguyen", text: "On time, professional, and the premium finish leveled up my car’s gloss big time." },
    { name: "T. O’Neal", text: "Best detail I’ve had. Transparent pricing and top‑tier craftsmanship." },
  ];
  return (
    <div>
      <SectionHeader kicker="Reviews" title="Customers love the shine" subtitle="A few words from drivers we’ve helped." />
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className={`rounded-3xl border border-neutral-200 bg-white p-6 ${CARD_RING}`}>
            <div className="flex gap-1 text-sky-700">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
            <p className="mt-3 text-neutral-700">“{r.text}”</p>
            <p className="mt-4 text-sm font-semibold">{r.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "Premium Wash", message: "" });
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...form, brand: BRAND, submittedAt: new Date().toISOString() };
    console.log("Booking request", payload);

    // Mailto fallback to send details to the requested email immediately
    const subject = encodeURIComponent(`${BRAND} – Booking Request`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nNotes: ${form.message}\nCity: ${CITY}`
    );
    const mailto = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    if (typeof window !== "undefined") {
      window.location.href = mailto;
    }

    // Optional: also POST to /api/book if you add a backend route
    fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {/* no-op */});

    setSent(true);
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div>
        <SectionHeader kicker="Booking" title="Lock in your shine" subtitle="Tell us about your vehicle. We’ll confirm availability and price." compact />
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Full Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Input label="Phone" required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          </div>
          <Input label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <Select
            label="Service"
            options={["Premium Wash", "Exterior Wash & Gloss", "Full Interior", "Other"]}
            value={form.service}
            onChange={(v) => setForm({ ...form, service: v })}
          />
          <Textarea label="Vehicle & Notes" placeholder="Year, make, model, color, condition, pet hair, etc." value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
          <button className={`w-full rounded-2xl ${PRIMARY_BTN} py-3`}>Request Appointment</button>
          {sent && (
            <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
              Thanks! Your email app should open with your request pre‑filled. We also attempted to send this to our server.
            </p>
          )}
        </form>
      </div>
      <div className={`rounded-3xl border border-neutral-200 p-6 bg-white ${CARD_RING}`}>
        <h3 className="font-semibold">Need it sooner?</h3>
        <p className="text-neutral-600 mt-1">
          Text or call <a className="underline" href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}>{PHONE}</a>. We often have next‑day openings.
        </p>
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5" /> Mon–Sat 8AM–6PM • Sunday by appointment</li>
          <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5" /> Mobile service across {CITY}</li>
          <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5" /> {PHONE}</li>
        </ul>
        <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm text-neutral-700 hover:text-neutral-900"><Instagram className="w-4 h-4" /> Follow us on Instagram</a>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-10 border-t border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-600">© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
        <div className="flex items-center gap-4 text-sm">
          <a href="#pricing" className="text-neutral-700 hover:text-neutral-900">Packages</a>
          <a href="#services" className="text-neutral-700 hover:text-neutral-900">Services</a>
          <a href={`mailto:${EMAIL}`} className="text-neutral-700 hover:text-neutral-900">Email Us</a>
        </div>
      </div>
    </footer>
  );
}

// =============== UI Primitives (Tailwind only) ===============
function SectionHeader({ kicker, title, subtitle, compact = false }: { kicker: string; title: string; subtitle?: string; compact?: boolean }) {
  return (
    <div className={compact ? "" : "text-center max-w-3xl mx-auto"}>
      <p className="uppercase tracking-wider text-xs text-sky-700">{kicker}</p>
      <h2 className={`font-black tracking-tight ${compact ? "text-2xl" : "text-3xl md:text-4xl"}`}>{title}</h2>
      {subtitle && <p className={`mt-2 text-neutral-600 ${compact ? "text-sm" : ""}`}>{subtitle}</p>}
    </div>
  );
}

function Input({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="block text-sm">
      <span className="text-neutral-700">{label}{required && <span className="text-red-600"> *</span>}</span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-4 ring-sky-200"
      />
    </label>
  );
}

function Textarea({ label, value, onChange, placeholder = "" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block text-sm">
      <span className="text-neutral-700">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={5}
        className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-4 ring-sky-200"
      />
    </label>
  );
}

function Select({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block text-sm">
      <span className="text-neutral-700">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-4 ring-sky-200 bg-white"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </label>
  );
}

// ================= AI Assistant (client‑side FAQ + lead capture) =================
function ChatWidget({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([
    { role: "assistant", text: `Hey! I’m the ${BRAND} assistant. Ask me about pricing, services, availability, or get a fast quote.` },
  ]);
  const [input, setInput] = useState("");

  function onSend(e?: React.FormEvent) {
    e?.preventDefault();
    const val = input.trim();
    if (!val) return;
    const userMsg = { role: "user" as const, text: val };
    const botMsg = { role: "assistant" as const, text: assistantReply(val) };
    setMessages((m) => [...m, userMsg, botMsg]);
    setInput("");
  }

  return (
    <div className="fixed right-4 bottom-4 z-50">
      {open && (
        <div className="w-[92vw] max-w-sm h-[60vh] max-h-[640px] rounded-3xl border border-neutral-200 bg-white shadow-2xl overflow-hidden flex flex-col">
          <div className="p-3 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl ${PRIMARY_BTN}`}><MessageSquare className="w-4 h-4" /></div>
              <div>
                <p className="text-sm font-semibold">{BRAND} Assistant</p>
                <p className="text-xs text-neutral-500">Instant answers • No hold music</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-2 hover:bg-neutral-100 rounded-xl" aria-label="Close chat"><X className="w-4 h-4" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.role === "assistant" ? "bg-neutral-100" : `${PRIMARY_BTN} ml-auto`}`}>{m.text}</div>
            ))}
          </div>
          <form onSubmit={onSend} className="p-3 border-t border-neutral-200 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, services, availability…"
              className="flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-4 ring-sky-200"
            />
            <button className={`rounded-xl px-3 py-2 text-sm ${PRIMARY_BTN}`}>Send</button>
          </form>
          <div className="px-3 pb-3 text-[11px] text-neutral-500">For custom AI replies, connect this widget to your backend API.</div>
        </div>
      )}
      {!open && (
        <button onClick={() => setOpen(true)} className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 ${PRIMARY_BTN} shadow-lg`} aria-label="Open chat">
          <MessageSquare className="w-4 h-4" /> Chat with us
        </button>
      )}
    </div>
  );
}

// ================= Development-only Smoke Tests =================
(function runDevTestsOnce() {
  if (typeof window === "undefined") return;
  const w = window as any;
  if (w.__morenosTestsRan) return;
  w.__morenosTestsRan = true;
  try {
    const tests: { name: string; q: string; expectIncludes: string }[] = [
      { name: "Hours intent", q: "What are your hours?", expectIncludes: "Mon–Sat" },
      { name: "Pricing intent", q: "how much", expectIncludes: "Express Wash $79" },
      { name: "Interior intent", q: "Do you shampoo carpets?", expectIncludes: "deep carpet wash" },
      { name: "Location intent", q: "where are you located", expectIncludes: CITY.split(" ")[0] },
      { name: "Booking intent", q: "can I book tomorrow", expectIncludes: PHONE.slice(0, 4) },
      { name: "Fallback intent", q: "blorb", expectIncludes: "quick quote" },
    ];
    const results = tests.map((t) => {
      const ans = assistantReply(t.q);
      const pass = ans.toLowerCase().includes(t.expectIncludes.toLowerCase());
      return { ...t, pass, ans };
    });
    const passed = results.filter((r) => r.pass).length;
    console.groupCollapsed(`Morenos Auto Details – Assistant tests (${passed}/${results.length} passing)`);
    results.forEach((r) => {
      if (r.pass) {
        console.log(`✅ ${r.name}:`, r.ans);
      } else {
        console.warn(`❌ ${r.name}:`, r.ans, `— expected to include:`, r.expectIncludes);
      }
    });
    console.groupEnd();
  } catch (err) {
    console.error("Test harness error:", err);
  }
})();
