"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { href: "/home", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/profile", label: "Profile" },
];

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (!token || !userData) {
      router.push("/");
      return;
    }
    setUser(JSON.parse(userData));

    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-dropdown]")) setDropdownOpen(false);
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  }

  if (!user) return null;

  return (
    <div className="min-h-screen text-[#3d3229]">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#1f1f1f] shadow-lg shadow-black/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/home" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7355] to-[#a0896b] text-sm font-bold text-white shadow-md">
              B
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">Barefoot</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.25em] text-[#c4a87c] sm:block">Arthemis</span>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-[#8B7355] to-[#a0896b] text-white shadow-sm"
                      : "text-[#c4a87c] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 transition focus-within:border-[#8B7355]/40 focus-within:bg-white/10 sm:flex">
              <svg className="h-3.5 w-3.5 shrink-0 text-[#c4a87c]/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const val = (e.target as HTMLInputElement).value.trim();
                    if (val) router.push("/products?search=" + encodeURIComponent(val));
                  }
                }}
                className="w-28 bg-transparent text-xs text-white/80 outline-none placeholder:text-[#8B7355]/50 lg:w-40"
              />
            </div>

            <Link
              href="/wishlist"
              className="rounded-xl p-2 text-[#c4a87c]/70 hover:text-white hover:bg-white/5 transition"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </Link>

            <Link href="/cart" className="relative rounded-xl p-2 text-[#c4a87c]/70 hover:text-white hover:bg-white/5 transition">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-[#8B7355] to-[#a0896b] text-[8px] font-bold text-white shadow-sm">3</span>
            </Link>

            <div className="relative" data-dropdown>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 border-l border-white/10 pl-3 ml-1 cursor-pointer"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8B7355] to-[#a0896b] text-xs font-bold text-white shadow-sm">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden text-sm font-medium text-white/70 sm:block">{user.name}</span>
                <svg className={`hidden h-3 w-3 text-[#8B7355]/60 transition sm:block ${dropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-white/10 bg-[#0a0a0a] p-2 shadow-xl backdrop-blur-xl">
                  <div className="border-b border-white/10 px-3 py-2.5">
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-[#8B7355]/70">{user.email}</p>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {[
                      { href: "/profile", label: "My Profile", icon: "◉" },
                      { href: "/wishlist", label: "Wishlist", icon: "♡" },
                      { href: "/cart", label: "My Cart", icon: "⊞" },
                      { href: "/home", label: "Orders", icon: "☰" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#8B7355]/60 transition hover:bg-white/5 hover:text-white"
                      >
                        <span className="text-base">{item.icon}</span>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-1 border-t border-white/10 pt-1">
                    <button
                      onClick={() => { handleLogout(); setDropdownOpen(false); }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#8B7355]/60 transition hover:bg-white/5"
                    >
                      <span className="text-base">⏻</span>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16">{children}</main>
    </div>
  );
}
