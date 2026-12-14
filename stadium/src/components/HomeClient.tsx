"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  Calendar,
  Compass,
  Eye,
  Info,
  MapPin,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react";
import { Reveal, CountUp } from "@/components/ui/Reveal";
import { formatMatchDate, formatMatchTime, formatUzs } from "@/lib/format";
import { STADIUM_SPEC } from "@/lib/stadium-geometry";

export interface HomeMatchCard {
  id: string;
  title: string;
  competition: string;
  homeTeam: string;
  awayTeam: string;
  homeLogoColor: string;
  awayLogoColor: string;
  kickoffAt: string;
  status: string;
  isFeatured: boolean;
  description: string | null;
  bookedCount: number;
  availableCount: number;
  minPrice: number;
  maxPrice: number;
}

export function HomeClient({
  matches,
  totalPrototypeSeats,
}: {
  matches: HomeMatchCard[];
  totalPrototypeSeats: number;
}) {
  const featuredMatch = matches.find((m) => m.isFeatured) || matches[0];

  return (
    <main className="min-h-screen bg-[#050b18]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 pt-14 pb-20 sm:pt-20 sm:pb-28">
        {/* Ambient Pitch & Navy Gradients */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[140px]" />
        <div className="pointer-events-none absolute top-20 right-0 h-[360px] w-[420px] rounded-full bg-sky-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-emerald-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              PFC Navbahor Namangan • Markaziy Stadium
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Step Inside{" "}
              <span className="gradient-pan bg-gradient-to-r from-yellow-300 via-emerald-300 to-sky-400 to-yellow-300 bg-clip-text text-transparent">
                Navbahor 3D Stadium
              </span>{" "}
              Before Kickoff.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore Markaziy Stadium in Namangan from an interactive aerial 3D
              bowl, glide smoothly into any tribune, sector, and row, preview
              the exact football pitch sightline from your seat, and reserve
              electronic QR tickets online.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={featuredMatch ? `/stadium?matchId=${featuredMatch.id}` : "/stadium"}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:scale-[1.02] active:scale-95"
              >
                <Ticket className="h-4 w-4" />
                Buy Tickets
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/stadium"
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-emerald-400/60 hover:bg-white/10"
              >
                <Box className="h-4 w-4 text-emerald-400" />
                Interactive 3D Stadium
              </Link>
            </div>

            {/* Key Venue Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
              <div>
                <div className="text-2xl font-black text-white">~<CountUp value={21913} /></div>
                <div className="text-xs text-slate-400">Official Capacity</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-400">
                  <CountUp value={totalPrototypeSeats} />
                </div>
                <div className="text-xs text-slate-400">Interactive 3D Seats</div>
              </div>
              <div>
                <div className="text-2xl font-black text-yellow-300">5-Step</div>
                <div className="text-xs text-slate-400">Seat Sightline Flight</div>
              </div>
            </div>
          </motion.div>

          {/* Featured Match Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="float-slow lg:col-span-5"
          >
            {featuredMatch ? (
              <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-yellow-400/20 px-3 py-1 text-[11px] font-bold tracking-wider text-yellow-300 uppercase">
                    Featured Matchday
                  </span>
                  <span className="text-xs font-medium text-emerald-400">
                    {featuredMatch.availableCount.toLocaleString()} seats left
                  </span>
                </div>

                <div className="mt-5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {featuredMatch.competition}
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex-1 text-center">
                    <div
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black text-slate-950 shadow-lg"
                      style={{ backgroundColor: featuredMatch.homeLogoColor }}
                    >
                      NAV
                    </div>
                    <div className="mt-2 text-xs font-bold text-white">
                      {featuredMatch.homeTeam}
                    </div>
                  </div>

                  <div className="text-xs font-black tracking-widest text-slate-500">
                    VS
                  </div>

                  <div className="flex-1 text-center">
                    <div
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black text-slate-950 shadow-lg"
                      style={{ backgroundColor: featuredMatch.awayLogoColor }}
                    >
                      AWY
                    </div>
                    <div className="mt-2 text-xs font-bold text-white">
                      {featuredMatch.awayTeam}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    {formatMatchDate(featuredMatch.kickoffAt)} •{" "}
                    {formatMatchTime(featuredMatch.kickoffAt)}
                  </span>
                  <span className="font-bold text-emerald-300">
                    From {formatUzs(featuredMatch.minPrice)}
                  </span>
                </div>

                <Link
                  href={`/stadium?matchId=${featuredMatch.id}`}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  <Eye className="h-4 w-4" />
                  Launch 3D Seat Picker
                </Link>
              </div>
            ) : null}
          </motion.div>
        </div>
      </section>

      {/* UPCOMING MATCHES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
              Match Schedule (Configurable Prototype Fixtures)
            </span>
            <h2 className="mt-1 text-3xl font-black text-white">
              Upcoming Fixtures at Markaziy
            </h2>
          </div>
          <Link
            href="/matches"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            View all matches
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {matches.map((match, idx) => (
            <Reveal key={match.id} delay={idx * 0.08} hover className="h-full">
            <div
              className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0a1428] p-5 transition-colors hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-400">
                    {match.competition}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
                    {match.availableCount.toLocaleString()} seats available
                  </span>
                </div>
                <h3 className="mt-2.5 text-xl font-bold text-white">
                  {match.title}
                </h3>
                {match.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {match.description}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="text-xs text-slate-300">
                  <div className="font-semibold text-white">
                    {formatMatchDate(match.kickoffAt)} •{" "}
                    {formatMatchTime(match.kickoffAt)}
                  </div>
                  <div className="text-emerald-400">
                    {formatUzs(match.minPrice)} – {formatUzs(match.maxPrice)}
                  </div>
                </div>

                <Link
                  href={`/stadium?matchId=${match.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
                >
                  Select Seats in 3D
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5-STEP 3D CAMERA WORKFLOW */}
      <section className="border-y border-white/10 bg-[#071022] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Cinematic Seat Discovery
            </span>
            <h2 className="mt-1 text-3xl font-black text-white">
              From Aerial Bowl to Exact Pitch Sightline
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                step: "01",
                title: "Aerial Overview",
                desc: "Start high above the full Navbahor stadium bowl, track, roof, and pitch.",
              },
              {
                step: "02",
                title: "Tribune Focus",
                desc: "Click West VIP, East, North Fan, or South stands for a smooth flight.",
              },
              {
                step: "03",
                title: "Sector & Rows",
                desc: "Inspect pricing tiers and individual numbered rows across the stand.",
              },
              {
                step: "04",
                title: "Seat Close-Up",
                desc: "Zoom right into a row to pick Green available seats in multi-seat cart.",
              },
              {
                step: "05",
                title: "Pitch Perspective",
                desc: "Preview the field, goals, distance, and angle from your exact seat.",
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.07} hover>
              <div
                className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.05]"
              >
                <div className="text-xs font-black text-emerald-400">
                  STEP {item.step}
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  {item.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STADIUM INFORMATION & PROTOTYPE TRANSPARENCY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">
              Venue Profile
            </span>
            <h2 className="mt-1 text-3xl font-black text-white">
              {STADIUM_SPEC.name} ({STADIUM_SPEC.localName})
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Located in Namangan, Uzbekistan, Markaziy Stadium originally opened
              on August 11, 1956 and serves as the home ground of PFC Navbahor
              Namangan (&ldquo;Lochinlar&rdquo;). Following major modernizations in
              2009 and 2013–2014 to meet AFC and FIFA all-seater standards, its
              official seating capacity is approximately 21,913–22,000 spectators,
              featuring a natural grass pitch (~110–112m × 72m) surrounded by an
              athletics running track, partial grandstand roofing, and four
              floodlight towers.
            </p>

            <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Info className="h-4 w-4" />
                Configurable 3D Prototype Layout Notice
              </div>
              <p className="mt-1.5">
                Detailed internal sector-by-sector seat maps for Markaziy Stadium
                are managed by the club ticket office and are not publicly
                published globally. This platform implements a{" "}
                <strong>configurable {totalPrototypeSeats.toLocaleString()}-seat 3D prototype</strong>{" "}
                across 4 tribunes and 16 sectors modeled around the stadium&apos;s
                verified bowl + running track architecture. Administrators can
                adjust sectors, rows, seats, and prices dynamically in the Admin
                Dashboard.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
            {[
              {
                icon: Users,
                label: "Official Capacity",
                value: "~21,913 – 22,000",
              },
              {
                icon: Compass,
                label: "Pitch Surface",
                value: "Natural Grass (~110–112m × 72m)",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Namangan, Uzbekistan",
              },
              {
                icon: ShieldCheck,
                label: "Payment Readiness",
                value: "Click & Payme (UZS)",
              },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 0.07} hover>
              <div
                className="h-full rounded-2xl border border-white/10 bg-[#0a1428] p-4 transition-colors hover:border-emerald-400/40"
              >
                <stat.icon className="h-5 w-5 text-emerald-400" />
                <div className="mt-3 text-xs text-slate-400">{stat.label}</div>
                <div className="mt-1 text-sm font-bold text-white">
                  {stat.value}
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
