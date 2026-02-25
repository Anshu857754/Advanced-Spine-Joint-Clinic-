import Image from "next/image";
import { CalendarCheck2, CheckCircle2, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { clinicData } from "@/lib/clinicData";
import AppointmentForm from "./appointment-form";
import FloatingWhatsApp from "./floating-whatsapp";
import ImageNote from "./image-note";
import MobileActionBar from "./mobile-action-bar";
import SiteHeader from "./site-header";

const services = [
  {
    title: "Chiropractic Consultation",
    description:
      "Professional assessment and supportive care planning tailored to individual movement and comfort goals.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Physiotherapy Sessions",
    description:
      "Guided therapy sessions focused on mobility, everyday function, and consistent physical care routines.",
    image:
      "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Posture and Movement Guidance",
    description:
      "Practical posture and movement support to help patients maintain better body mechanics in daily life.",
    image:
      "https://images.pexels.com/photos/4506109/pexels-photo-4506109.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default function ClinicLanding() {
  return (
    <div id="top" className="bg-slate-100 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1800&q=80"
              alt="Modern clinic interior"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-900/70 to-sky-900/45" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <p className="mb-4 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-semibold tracking-wide text-sky-100">
                {clinicData.category} in {clinicData.city}
              </p>
              <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Calm, modern physiotherapy and chiropractic support for your daily movement needs.
              </h1>
              <p className="mt-5 max-w-2xl text-base text-sky-100 sm:text-lg">
                {clinicData.fullName}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={clinicData.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-gold-400"
                >
                  <Phone size={16} />
                  Call Now
                </a>
                <a
                  href={clinicData.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-sky-200/60 bg-sky-100/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-100/30"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a
                  href="#appointment"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <CalendarCheck2 size={16} />
                  Book Appointment
                </a>
              </div>
            </div>

            <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-sm text-sky-50 backdrop-blur-sm">
              <Star className="fill-gold-300 text-gold-300" size={16} />
              <span className="font-semibold">{clinicData.rating.toFixed(1)} rating</span>
              <span aria-hidden="true">|</span>
              <span>{clinicData.reviewCount} reviews</span>
            </div>
            <ImageNote />
          </div>
        </section>

        <section id="about" className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="section-kicker">About the Clinic</p>
              <h2 className="section-title">Professional care environment in Pune</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300">
                {clinicData.brandName} is a {clinicData.category.toLowerCase()} clinic located in {clinicData.city}.
                The clinic presents a modern and patient-focused environment designed for comfortable consultations
                and guided therapy sessions.
              </p>
              <p className="mt-4 text-slate-600 dark:text-slate-300">
                Contact the team directly by phone or WhatsApp to plan your visit and preferred appointment timing.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Clinic ambience"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
              <div className="px-4 pb-4">
                <ImageNote />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="border-t border-slate-200 bg-slate-100 py-16 dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="section-kicker">Services</p>
            <h2 className="section-title">Physiotherapy and chiropractic support categories</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={900}
                    height={600}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{service.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <ImageNote />
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="section-kicker">Why Choose This Clinic</p>
            <h2 className="section-title">Built on accessibility and trust</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="reason-card">
                <MapPin className="text-navy-700 dark:text-sky-300" size={18} />
                <p className="font-semibold text-slate-900 dark:text-slate-100">Located in Pune</p>
              </div>
              <div className="reason-card">
                <Star className="text-gold-400" size={18} />
                <p className="font-semibold text-slate-900 dark:text-slate-100">{clinicData.rating.toFixed(1)} Star Rating</p>
              </div>
              <div className="reason-card">
                <CheckCircle2 className="text-sky-600 dark:text-sky-300" size={18} />
                <p className="font-semibold text-slate-900 dark:text-slate-100">{clinicData.reviewCount} Total Reviews</p>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="border-t border-slate-200 bg-slate-100 py-16 dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="section-kicker">Reviews & Trust</p>
            <h2 className="section-title">Verified public rating snapshot</h2>
            <div className="mt-8 max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{clinicData.rating.toFixed(1)} / 5.0</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Based on {clinicData.reviewCount} reviews</p>
            </div>
          </div>
        </section>

        <section id="location" className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="section-kicker">Location</p>
            <h2 className="section-title">Visit the clinic in Pune</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              City: <span className="font-semibold">{clinicData.city}</span>
            </p>
            <a
              href={clinicData.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </div>
        </section>

        <section id="appointment" className="border-t border-slate-200 bg-slate-100 py-16 dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="section-kicker">Appointment</p>
              <h2 className="section-title">Request an appointment</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300">
                Share your details and preferred time. The clinic team can follow up to coordinate your visit.
              </p>
            </div>
            <AppointmentForm />
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 className="section-title">Connect with Advanced Spine &amp; Joint Clinic</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={clinicData.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-navy-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  <Phone size={16} />
                  {clinicData.phoneDisplay}
                </a>
                <a
                  href={clinicData.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1fb65a]"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a
                  href={clinicData.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <MapPin size={16} />
                  Google Maps
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1400&q=80"
                alt="Calm healthcare visual"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
              <div className="px-4 pb-4">
                <ImageNote />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-950 px-4 py-10 text-sm text-slate-300 dark:border-slate-800 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-1">
          <p className="font-semibold text-white">Demo website by Nexviatech</p>
          <a href="https://nexviatech.online" className="w-fit hover:text-sky-300">
            https://nexviatech.online
          </a>
          <a href="mailto:info@nexviatech.online" className="w-fit hover:text-sky-300">
            info@nexviatech.online
          </a>
        </div>
      </footer>

      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
