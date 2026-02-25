import { CalendarCheck2, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinicData } from "@/lib/clinicData";
import Logo from "./logo";
import ThemeToggle from "./theme-toggle";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Trust" },
  { href: "#location", label: "Location" },
  { href: "#appointment", label: "Appointment" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" aria-label="Go to top">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 text-sm md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-medium text-slate-600 transition hover:text-navy-700 dark:text-slate-300 dark:hover:text-sky-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={clinicData.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-navy-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800 lg:inline-flex"
          >
            <Phone size={16} />
            Call
          </a>
          <a
            href={clinicData.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800 transition hover:bg-sky-100 lg:inline-flex dark:border-sky-800 dark:bg-sky-950 dark:text-sky-200"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
          <a
            href="#appointment"
            className="hidden items-center gap-2 rounded-full bg-gold-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-gold-400 lg:inline-flex"
          >
            <CalendarCheck2 size={16} />
            Book
          </a>
          <a
            href={clinicData.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
          >
            <MapPin size={14} />
            Directions
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
