"use client";
import React from "react";
import logo from "../assets/logo.png";
import Image from "next/image";
import Link from "next/link";
import {FloatingNav} from "./ui/MobileNav";

const NavLinks = [
  { id: 2, name: "About", url: "#about" },
  { id: 3, name: "Experience", url: "#experience" },
  { id: 4, name: "Services", url: "#services" },
  { id: 5, name: "Testimonials", url: "#testimonials" },
  { id: 6, name: "Book now", url: "#booknow" },
];


const Navbar = () => {
  return (
    <>
      <div className="relative z-10 mb-10 md:mb-14">
        <div className="container py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            {/* logo section */}
            <Link href={"/"} className="flex items-center gap-2 shrink-0">
              <Image
                src={logo}
                alt="GS Cleaning logo"
                className="h-12 w-12 md:h-14 md:w-14"
                height={56}
                width={56}
              />
              <span className="text-lg md:text-xl font-bold text-neutral-800 whitespace-nowrap">
                GS Cleaning
              </span>
            </Link>
            {/* desktop menu section  */}
            <nav className="hidden md:block">
              <ul className="flex items-center gap-6 lg:gap-8">
                {NavLinks.map(({ id, url, name }) => {
                  return (
                    <li key={id}>
                      <a
                        className="text-[#3a3939] text-base font-medium hover:text-yellow-500 border-b-2 border-transparent hover:border-yellow-500 transition-colors duration-300 py-2"
                        href={url}
                      >
                        {name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
      {/* Rendered outside the header's stacking context so its z-index isn't
          capped by the ancestor's `relative z-10` and it can float above the
          hero image while scrolling. */}
      <FloatingNav />
    </>
  );
};

export default Navbar;
