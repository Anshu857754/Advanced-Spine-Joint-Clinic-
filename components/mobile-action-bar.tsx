import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { clinicData } from "@/lib/clinicData";

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-2 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2">
        <a
          href={clinicData.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-navy-700 text-xs font-semibold text-white"
        >
          <Phone size={15} />
          Call
        </a>
        <a
          href={clinicData.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-[#25D366] text-xs font-semibold text-white"
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
        <a
          href="#appointment"
          className="inline-flex h-11 items-center justify-center gap-1 rounded-xl bg-gold-300 text-xs font-semibold text-slate-900"
        >
          <CalendarCheck2 size={15} />
          Book
        </a>
      </div>
    </div>
  );
}
