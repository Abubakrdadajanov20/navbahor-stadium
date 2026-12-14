import Link from "next/link";
import { MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040914] py-12 text-slate-400 print:hidden">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-emerald-500 text-xs font-black text-slate-950">
              PN
            </span>
            <span className="font-bold tracking-wide uppercase">
              Navbahor Central Stadium
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed">
            Interactive 3D ticketing platform for Markaziy Stadium in Namangan,
            Uzbekistan — home of PFC Navbahor (&ldquo;Lochinlar&rdquo;).
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-emerald-400" />
            Namangan, Uzbekistan • Capacity ~21,913–22,000
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Platform Navigation
          </h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link href="/stadium" className="hover:text-emerald-400">
                Interactive 3D Stadium Explorer
              </Link>
            </li>
            <li>
              <Link href="/matches" className="hover:text-emerald-400">
                Upcoming Matches & Pricing
              </Link>
            </li>
            <li>
              <Link href="/my-tickets" className="hover:text-emerald-400">
                My Electronic QR Tickets
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-emerald-400">
                Stadium Admin Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Payments & Prototype Notice
          </h3>
          <p className="mt-3 text-xs leading-relaxed">
            Prepared for Uzbekistan payment gateways{" "}
            <span className="font-semibold text-white">Click</span> and{" "}
            <span className="font-semibold text-white">Payme</span>. Real
            payments require live merchant credentials; no fake payment
            approvals are simulated.
          </p>
          <p className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
            Seating sectors and match fixtures represent a configurable prototype
            ready for official club data synchronization.
          </p>
        </div>
      </div>
    </footer>
  );
}
