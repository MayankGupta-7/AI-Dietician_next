


"use client";
import Link from "next/link";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isDietOpen, setIsDietOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".diet-dropdown")) {
        setIsDietOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav className="w-full bg-gradient-to-r from-gray-700 via-gray-600 to-gray-800 shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-white hover:text-yellow-300 transition-colors">
          DesiDiet
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/contact" className="nav-link">Contact</Link>
          <Link href="/team" className="nav-link">Team</Link>

          {/* Diet Dropdown */}
          <div className="relative diet-dropdown">
            <button
              onClick={() => setIsDietOpen((prev) => !prev)}
              className="nav-link flex items-center gap-1"
            >
              Diet Type
              <span className="text-xs">{isDietOpen ? "▲" : "▼"}</span>
            </button>
            {isDietOpen && (
              <div className="absolute mt-2 bg-grey-800  rounded-lg shadow-lg py-2 w-40">
                <Link href="/vegetarian" className="block px-4 py-2 hover:bg-blue-500">Vegetarian</Link>
                <Link href="/vegan" className="block px-4 py-2 hover:bg-blue-500">Vegan</Link>
                <Link href="/keto" className="block px-4 py-2 hover:bg-blue-500">Keto</Link>
                <Link href="/paleo" className="block px-4 py-2 hover:bg-blue-500">Paleo</Link>
              </div>
            )}
          </div>

          <Link href="/login" className="nav-link">Login/SignUp</Link>

          {/* Settings */}
          {/* <button className="p-2 rounded-full hover:bg-white/20 transition-colors duration-300">
            <Cog6ToothIcon className="w-6 h-6 text-white" />
          </button> */}
        </div>
      </div>
    </nav>
  );
}
