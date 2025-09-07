"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, User } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/smart-claims", label: "Smart Claims" },
  { href: "/digital-receipts", label: "Digital Receipts" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-extrabold text-brand tracking-tight">
            fincortex
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-brand transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="flex items-center gap-1 text-gray-600 hover:text-brand transition-colors"
            >
              <User size={20} />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg border-t px-4 pb-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-gray-700 hover:text-brand font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="flex items-center gap-2 text-gray-600 hover:text-brand"
            onClick={() => setMobileOpen(false)}
          >
            <User size={20} />
            <span>Profile</span>
          </Link>
        </div>
      )}
    </nav>
  );
}
