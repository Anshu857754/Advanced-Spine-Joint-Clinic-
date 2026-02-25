"use client";

import { FormEvent, useState } from "react";

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="preferredTime" className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Preferred Time
        </label>
        <input
          id="preferredTime"
          name="preferredTime"
          type="text"
          required
          placeholder="e.g., Morning / Evening"
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-navy-700 px-4 text-sm font-semibold text-white transition hover:bg-navy-800"
      >
        Request Appointment
      </button>

      {submitted ? (
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
          Thank you. Your appointment request has been received.
        </p>
      ) : null}
    </form>
  );
}
