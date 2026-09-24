"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { type ReactNode } from "react";
import logoDark from "@/public/images/logo-dark.svg";
import iconClose from "@/public/images/icon-close.svg";
import iconHamburger from "@/public/images/icon-hamburger.svg";
import Button from "./Button";

interface HeaderProps {
  children?: ReactNode;
}

export default function Navbar({ children }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
  ];

  return (
    <header className="h-20 flex items-center  justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <Image src={logoDark} alt="DigitalBank Logo" />
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex  items-stretch h-full  gap-8 text-sm text-gray-600">
        {navLinks.map((link) => (
          <Link
            href={link.href}
            key={link.name}
            className="flex items-center border-b-4 border-transparent      hover:border-green-500 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Desktop CTA button */}
      <div className="hidden lg:block">
        <Button>Request Invite</Button>
      </div>

      {/* Mobile Hamburger / close Button Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden focus:outline-hidden p-2"
        aria-label="Toggle Menu"
      >
        {isOpen ? (
          // Close (X) Icon
          <img src="/images/icon-close.svg" />
        ) : (
          // Hamburger Icon
          <img src="/images/icon-hamburger.svg" />
        )}
      </button>

      {/* Mobile Menu Dropdown Card (shown when open) */}
      {isOpen && (
        <div className="absolute top-24 left-6 right-6 bg-white rounded-lg shadow-2xl py-8 flex flex-col items-center gap-6 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-blue-950 font-medium text-lg hover:text-green-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
