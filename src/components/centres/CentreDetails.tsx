'use client'

import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  BadgeCheck,
  Leaf,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  CalendarDays,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Centre } from "@/types";
import Link from "next/link";

type CentreDetailsProps = {
  centre: Centre;

};


export function CentreDetails({
  centre,

}: CentreDetailsProps) {
  const email = `hello@ayursetu.in?subject=${encodeURIComponent(
    "Enquiry about " + centre.name
  )}`;

  const images = centre.images?.length
    ? centre.images
    : [];

  return (
    <main className="min-h-screen bg-[#faf9f5]">

      {/* Header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-5 py-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-sm text-zinc-600 hover:text-green-800"
          >
            <ArrowLeft size={17} />
            Back to centres
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-8">

        {/* Centre heading */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 mb-7">

          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {centre.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                  <BadgeCheck size={14} />z
                  Verified Partner
                </span>
              )}

              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800">
                Ayurvedic Wellness Centre
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-semibold text-zinc-900">
              {centre.name}
            </h1>

            <p className="flex items-center gap-2 mt-3 text-sm text-zinc-500">
              <MapPin size={16} />
              {centre.city}, {centre.state}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-4 min-w-[210px]">
            <p className="text-xs text-zinc-500 mb-1">
              INDICATIVE PRICING FROM
            </p>
            <p className="text-2xl font-semibold text-green-800">
              {centre.priceFrom
                ? `₹${centre.priceFrom.toLocaleString("en-IN")}`
                : "Contact us"}
            </p>
            {centre.priceFrom && (
              <p className="text-xs text-zinc-400">
                Per session
              </p>
            )}
          </div>
        </div>

        {/* Image gallery */}
        {images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
            <div className="md:col-span-2 h-[280px] md:h-[420px] overflow-hidden rounded-2xl">
              <img
                src={images[0]}
                alt={`${centre.name} wellness centre`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="hidden md:grid grid-rows-2 gap-3">
              {images.slice(1, 3).map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${centre.name} facility ${index + 2}`}
                  className="w-full h-full min-h-0 object-cover rounded-2xl"
                />
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">

            {/* About */}
            <section className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="text-green-700" size={21} />
                <h2 className="text-xl font-semibold">
                  About the Centre
                </h2>
              </div>

              <p className="text-sm leading-7 text-zinc-600">
                Welcome to {centre.name}, a partner Ayurvedic
                wellness centre offering traditional Ayurvedic
                therapies and Panchakarma services.

                Our partner centre provides an opportunity to
                explore traditional wellness practices under
                the guidance of its practitioners.
              </p>
            </section>

            {/* Services */}
            <section className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="text-green-700" size={21} />
                <h2 className="text-xl font-semibold">
                  Panchakarma & Wellness Services
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {centre.services.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 rounded-xl bg-[#f6f7f1] p-4"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-green-700 shrink-0"
                    />
                    <span className="text-sm font-medium">
                      {service}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Why choose */}
            <section className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-semibold mb-5">
                Centre Information
              </h2>

              <div className="grid sm:grid-cols-2 gap-5">

                <div className="flex gap-3">
                  <ShieldCheck className="text-green-700" />
                  <div>
                    <h3 className="font-medium text-sm">
                      Partner Centre
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      {centre.verified
                        ? "Verified AyurSetu partner listing"
                        : "Partner listing"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MapPin className="text-green-700" />
                  <div>
                    <h3 className="font-medium text-sm">
                      Location
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      {centre.city}, {centre.state}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Leaf className="text-green-700" />
                  <div>
                    <h3 className="font-medium text-sm">
                      Wellness Focus
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      Traditional Ayurvedic therapies
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CalendarDays className="text-green-700" />
                  <div>
                    <h3 className="font-medium text-sm">
                      Appointments
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      Enquire for availability
                    </p>
                  </div>
                </div>

              </div>
            </section>

          </div>

          {/* Sidebar */}
          <aside className="space-y-5">

            {/* Enquiry card */}
            <div className="bg-white border border-zinc-200  rounded-2xl p-6 shadow-sm sticky top-5">

              <h2 className="text-xl font-semibold mb-2">
                Interested in this Centre?
              </h2>

              <p className="text-sm text-zinc-500 leading-6 mb-6">
                Connect with our team to learn more about
                available therapies, pricing and appointments.
              </p>

              <Link
                href={`mailto:${email}`}
                className=" flex items-center justify-center gap-2 w-full rounded-xl bg-green-800 hover:bg-green-900 py-3 font-medium text-sm transition"
              >
                Enquire Now
                <ArrowUpRight size={17} color="white"/>
              </Link>

              <div className="border-t my-6" />

              <p className="text-xs font-semibold text-zinc-500 uppercase mb-4">
                Centre Overview
              </p>

              <div className="space-y-4">

                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-green-700" />
                  <div>
                    <p className="text-xs text-zinc-400">
                      Location
                    </p>
                    <p className="text-sm font-medium">
                      {centre.city}, {centre.state}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Leaf size={18} className="text-green-700" />
                  <div>
                    <p className="text-xs text-zinc-400">
                      Services
                    </p>
                    <p className="text-sm font-medium">
                      {centre.services.length} wellness services
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BadgeCheck size={18} className="text-green-700" />
                  <div>
                    <p className="text-xs text-zinc-400">
                      Verification
                    </p>
                    <p className="text-sm font-medium">
                      {centre.verified ? "Verified" : "Not verified"}
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-6 rounded-xl bg-[#f6f7f1] p-4">
                <p className="text-xs text-zinc-600 leading-5">
                  AyurSetu helps you discover partner centres.
                  Please confirm treatment suitability, practitioner
                  credentials and pricing directly before booking.
                </p>
              </div>

            </div>

          </aside>

        </div>

        {/* Bottom CTA */}
        <section className="mt-10 rounded-2xl bg-green-900 p-8 md:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-semibold">
              Begin your wellness journey
            </h2>
            <p className="text-sm text-green-100 mt-2">
              Get in touch with AyurSetu to enquire about this partner centre.
            </p>
          </div>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-green-900 px-6 py-3 text-sm font-semibold hover:bg-green-50"
          >
            Contact AyurSetu
            <ArrowUpRight size={17} />
          </a>
        </section>

      </div>
    </main>
  );
}
