"use client";

import Link from "next/link";
import { ShoppingBag, User, Menu, X, Phone } from "lucide-react";
import SearchBar from "@/components/molecules/SearchBar";
import { useCartStore } from "@/lib/store/cart-store";
import { useState } from "react";

const mainNav = [
  { name: "SHOP ALL", href: "/products/women" },
  { name: "NEW ARRIVALS", href: "/products/women?sort=newest" },
  { name: "COLLECTIONS", href: "/collections" },
];

const categoryNav = [
  { name: "WOMEN'S WEAR", href: "/products/women" },
  { name: "DRESSES", href: "/products/women" },
  { name: "DENIM", href: "/products/denim" },
  { name: "TOPS & SHIRTS", href: "/products/women" },
  { name: "SKIRTS", href: "/products/women" },
  { name: "WINTER COAT", href: "/products/women" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      {/* Announcement bar */}
      <div className="bg-neutral-900 text-white text-center py-2.5 px-4">
        <p className="text-xs sm:text-sm tracking-widest uppercase">
          COMPLIMENTARY EXPRESS SHIPPING ON ALL ORDERS OVER $250
        </p>
      </div>

      {/* Main navigation */}
      <div className="container">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Left: Main nav (desktop) or Menu (mobile) */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {mainNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs font-medium text-neutral-900 tracking-[0.2em] uppercase hover:text-neutral-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="lg:hidden p-2 text-neutral-700 hover:text-neutral-900 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Center: Logo + tagline */}
          <Link
            href="/"
            className="flex flex-col items-center justify-center absolute left-1/2 -translate-x-1/2 pointer-events-auto"
          >
            <span
              className="text-xl sm:text-2xl md:text-3xl font-sans font-semibold text-neutral-900 tracking-tight"
            >
              Nam&apos;s Ropa
            </span>
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-neutral-600 mt-0.5 hidden sm:block">
              CUSTOM GOWN TO STYLE
            </span>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            <a
              href="tel:+13073102686"
              className="hidden sm:flex p-2 text-neutral-700 hover:text-neutral-900 transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
            <div className="hidden md:block w-40 lg:w-48">
              <SearchBar placeholder="Search..." />
            </div>
            <Link
              href="/cart"
              className="p-2 text-neutral-700 hover:text-neutral-900 transition-colors relative"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[1rem] h-4 px-1 bg-neutral-900 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            </Link>
            <Link
              href="/account"
              className="p-2 text-neutral-700 hover:text-neutral-900 transition-colors"
              aria-label="User account"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <SearchBar placeholder="Search..." />
        </div>
      </div>

      {/* Secondary nav: Categories */}
      <div className="border-t border-neutral-200 bg-white">
        <div className="container">
          <nav
            className="flex items-center justify-center gap-6 lg:gap-10 py-3 overflow-x-auto scrollbar-hide"
            aria-label="Category navigation"
          >
            {categoryNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs font-medium text-neutral-900 tracking-[0.2em] uppercase whitespace-nowrap hover:text-neutral-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white">
          <nav className="container py-6" aria-label="Mobile navigation">
            <ul className="space-y-4">
              {mainNav.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block text-sm font-medium text-neutral-900 tracking-widest uppercase hover:text-neutral-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-4 border-t border-neutral-200">
                <span className="text-xs text-neutral-500 tracking-widest uppercase">Categories</span>
                <ul className="mt-3 space-y-2">
                  {categoryNav.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="block text-sm text-neutral-700 hover:text-neutral-900"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
