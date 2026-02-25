import { Activity } from "lucide-react";

export default function Logo() {
  return (
    <div className="inline-flex items-center gap-2">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-700 text-white shadow-sm dark:bg-gold-300 dark:text-slate-900">
        <Activity size={20} aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
        Advanced Spine &amp; Joint Clinic
      </span>
    </div>
  );
}
