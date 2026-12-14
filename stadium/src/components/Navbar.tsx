"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Box,
  Calendar,
  LogOut,
  Menu,
  Shield,
  Ticket,
  User,
  X,
} from "lucide-react";

interface NavUser {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<NavUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((d) => setUser(d.user || null))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/matches", label: "Matches", icon: Calendar },
    { href: "/stadium", label: "3D Stadium", icon: Box },
    { href: "/my-tickets", label: "My Tickets", icon: Ticket },
  ];

  return (
    <header
      className={`sticky top-0 z-50 h-16 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 print:hidden ${
        scrolled
          ? "border-white/15 bg-[#050b18]/92 shadow-lg shadow-black/30"
          : "border-white/10 bg-[#050b18]/75"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 via-amber-400 to-emerald-500 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20">
            PN
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-wide text-white uppercase">
              Navbahor 3D
            </div>
            <div className="text-[10px] font-medium tracking-widest text-emerald-400 uppercase">
              Markaziy Stadium
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-emerald-300" : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-emerald-500/15"
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                pathname.startsWith("/admin")
                  ? "bg-yellow-400/20 text-yellow-300"
                  : "text-amber-300 hover:bg-white/5"
              }`}
            >
              <Shield className="h-4 w-4" />
              Admin
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
                <User className="h-3.5 w-3.5 text-emerald-400" />
                <span className="max-w-[140px] truncate font-semibold text-white">
                  {user.name}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                title="Sign out"
                className="rounded-xl border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
              >
                <LogOut className={`h-4 w-4 ${loggingOut ? "animate-pulse" : ""}`} />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/login?mode=register"
                className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:-translate-y-px hover:bg-emerald-400 active:translate-y-0"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-xl border border-white/10 p-2 text-slate-200 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="border-b border-white/10 bg-[#071024]/98 px-4 py-4 shadow-2xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-yellow-300 hover:bg-white/10"
              >
                Admin Dashboard
              </Link>
            )}
            <div className="mt-2 border-t border-white/10 pt-3">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-2 text-sm font-semibold text-white"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out ({user.name})
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-white/15 py-2 text-center text-sm font-bold text-white"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/login?mode=register"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl bg-emerald-500 py-2 text-center text-sm font-bold text-slate-950"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
