import { useEffect, useRef, useState } from "react";
import markMask from "../../assets/ciq-mark-mask.png";
import { submitHolidayWebsiteLead } from "../../services/ghl";
import { trackFormSubmission } from "../../services/analytics";
import "./holidaySpecial.css";

/*
 * CIQ holiday special: the $599 holiday website.
 * Apple-style: palette tiles, the CIQ crescent mark gift-wrapped in CIQ
 * blue, ink and the logo's rose, a clean greeting, and a short form that
 * tags every entry "holiday_bonus" + "holiday_website_599" in GHL.
 * Shown Dec 1 - Jan 6 (html[data-season="holiday"], set in index.html).
 */

const BLUE = "#3b6ff0";
const INK = "#0f0f0f";
const CREAM = "#f7f6f1";
const ROSE = "#a86a6a";
const ROSE_SOFT = "#e9d3d0";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The crescent mark, gift-wrapped: four papers, a white ribbon and bow. */
function WrappedMark() {
  const W = 523;
  const H = 640;
  const X = 300; // ribbon crossing, over the open side of the crescent
  const Y = 330;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="img" aria-label="The CreativeIQ mark, gift-wrapped with a white bow">
      <defs>
        <mask id="ciq-mark" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <image href={markMask} x="0" y="0" width={W} height={H} />
        </mask>
        <pattern id="ciq-st-blue" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <rect width="26" height="26" fill="#9db8f7" />
          <rect width="13" height="26" fill={BLUE} />
        </pattern>
        <pattern id="ciq-dot-ink" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill={INK} />
          <circle cx="7.5" cy="7.5" r="6" fill={BLUE} />
          <circle cx="22.5" cy="22.5" r="6" fill={BLUE} />
        </pattern>
        <pattern id="ciq-dot-rose" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill={ROSE_SOFT} />
          <circle cx="7.5" cy="7.5" r="6" fill={ROSE} />
          <circle cx="22.5" cy="22.5" r="6" fill={ROSE} />
        </pattern>
        <pattern id="ciq-st-rose" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="26" height="26" fill={ROSE_SOFT} />
          <rect width="13" height="26" fill={INK} />
        </pattern>
      </defs>
      <g mask="url(#ciq-mark)">
        <rect x="0" y="0" width={X} height={Y} fill="url(#ciq-st-blue)" />
        <rect x={X} y="0" width={W - X} height={Y} fill="url(#ciq-dot-ink)" />
        <rect x="0" y={Y} width={X} height={H - Y} fill="url(#ciq-dot-rose)" />
        <rect x={X} y={Y} width={W - X} height={H - Y} fill="url(#ciq-st-rose)" />
        <rect x={X - 9} y="0" width="18" height={H} fill="#ffffff" />
        <rect x="0" y={Y - 9} width={W} height="18" fill="#ffffff" />
      </g>
      <g transform={`translate(${X} ${Y})`} fill="none" stroke="#ffffff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 0 C-26 -56 -92 -52 -78 -8 C-68 18 -28 12 0 0Z" />
        <path d="M0 0 C26 -56 92 -52 78 -8 C68 18 28 12 0 0Z" />
        <path d="M-5 8 L-38 72 M5 8 L38 72" />
      </g>
      <circle cx={X} cy={Y} r="15" fill="#ffffff" />
    </svg>
  );
}

const field =
  "w-full rounded-xl border border-[var(--c-border-strong)] bg-white px-4 py-3 font-sans text-[15px] text-[var(--c-ink)] outline-none transition placeholder:text-[var(--c-text-muted)] focus:border-[var(--c-accent)] focus:ring-2 focus:ring-[var(--c-accent-dim)]";

function HolidayForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    website: "",
    consent: false,
  });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please add your name and email.");
      return;
    }
    if (!form.consent) {
      setError("Please confirm your consent to continue.");
      return;
    }
    setStatus("sending");
    try {
      await submitHolidayWebsiteLead({ ...form, pagePath: window.location.pathname });
      trackFormSubmission("holiday_website_599");
      setStatus("done");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or call us.");
    }
  };

  if (status === "done") {
    return (
      <div className="flex h-full flex-col justify-center" role="status">
        <p className="font-sans text-2xl font-extrabold tracking-[-0.03em] text-[var(--c-ink)]">You're on the list.</p>
        <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--c-text-secondary)]">
          We'll reach out about your $599 holiday website. Happy holidays from the CreativeIQ team.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3" aria-labelledby="ciq-holiday-form-title">
      <p id="ciq-holiday-form-title" className="font-sans text-xl font-extrabold tracking-[-0.03em] text-[var(--c-ink)]">
        Claim the $599 holiday website
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor="hw-name">Name</label>
        <input id="hw-name" name="name" autoComplete="name" placeholder="Your name*" value={form.name} onChange={onChange} className={field} />
        <label className="sr-only" htmlFor="hw-email">Email</label>
        <input id="hw-email" name="email" type="email" autoComplete="email" placeholder="Email*" value={form.email} onChange={onChange} className={field} />
        <label className="sr-only" htmlFor="hw-phone">Phone</label>
        <input id="hw-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone" value={form.phone} onChange={onChange} className={field} />
        <label className="sr-only" htmlFor="hw-business">Business name</label>
        <input id="hw-business" name="businessName" autoComplete="organization" placeholder="Business name" value={form.businessName} onChange={onChange} className={field} />
      </div>
      <label className="sr-only" htmlFor="hw-website">Current website</label>
      <input id="hw-website" name="website" type="url" inputMode="url" placeholder="Current website, if you have one" value={form.website} onChange={onChange} className={field} />
      <label className="mt-1 flex cursor-pointer items-start gap-3">
        <input type="checkbox" name="consent" checked={form.consent} onChange={onChange} className="mt-0.5 h-4 w-4 accent-[var(--c-accent)]" />
        <span className="font-sans text-xs leading-relaxed text-[var(--c-text-muted)]">
          I consent to CreativeIQ contacting me about their services. I understand I can unsubscribe at any time.
        </span>
      </label>
      {error ? (
        <p className="font-sans text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-[var(--c-accent)] px-7 py-3.5 font-sans text-[15px] font-semibold text-white transition hover:bg-[#2f5fd9] disabled:opacity-60 sm:w-fit"
      >
        {status === "sending" ? "Sending..." : "Claim my holiday website"}
      </button>
    </form>
  );
}

export default function HolidaySpecial() {
  const ref = useRef(null);
  const [shown, setShown] = useState(reducedMotion);
  useEffect(() => {
    const el = ref.current;
    if (shown || !el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  const tile = (extra) => `ciq-tile relative overflow-hidden ${shown ? "is-in" : ""} ${extra}`;
  const delay = (i) => ({ transitionDelay: `${i * 70}ms` });

  return (
    <section ref={ref} id="holiday-special" aria-labelledby="ciq-holidays-title" className="bg-white">
      <div className="grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-[21rem_21rem]">
        {/* wrapped mark */}
        <div className={tile("order-1 col-span-2 flex h-[20rem] items-center justify-center lg:order-none lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:h-auto")} style={{ ...delay(0), background: CREAM }}>
          <div className="ciq-wrapped h-[80%] w-[66%]">
            <WrappedMark />
          </div>
        </div>

        {/* paper */}
        <div
          aria-hidden="true"
          className={tile("order-4 h-40 lg:order-none lg:col-span-3 lg:col-start-5 lg:row-start-1 lg:h-auto")}
          style={{ ...delay(1), background: `repeating-linear-gradient(-45deg, ${ROSE} 0 32px, #ffffff 32px 64px)` }}
        />
        <div
          aria-hidden="true"
          className={tile("order-5 h-40 lg:hidden")}
          style={{ ...delay(1), backgroundColor: ROSE_SOFT, backgroundImage: `radial-gradient(${ROSE} 26%, transparent 28%)`, backgroundSize: "30px 30px" }}
        />

        {/* greeting + offer */}
        <div className={tile("order-2 col-span-2 flex flex-col justify-center px-8 py-14 text-white sm:px-12 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:px-16 lg:py-0")} style={{ ...delay(2), background: BLUE }}>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-white/70">CreativeIQ holiday special</p>
          <h2 id="ciq-holidays-title" className="mt-4 font-sans text-[clamp(2.6rem,4.6vw,4.25rem)] font-extrabold leading-none tracking-[-0.04em]">
            Happy Holidays.
          </h2>
          <p className="mt-4 font-sans text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold tracking-[-0.03em] text-white">
            $599 holiday website.
          </p>
          <p className="mt-6 font-sans text-[15px] font-medium text-white/75">Built to Rank. Designed to Convert.</p>
        </div>

        {/* the form */}
        <div className={tile("order-3 col-span-2 flex flex-col justify-center px-6 py-12 sm:px-12 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:px-14 lg:py-0")} style={{ ...delay(3), background: CREAM }}>
          <HolidayForm />
        </div>
      </div>
    </section>
  );
}
