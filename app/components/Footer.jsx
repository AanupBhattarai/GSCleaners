import Link from "next/link";
import React from "react";
import { FaGlobeAmericas, FaMailBulk, FaPhone } from "react-icons/fa";
import Image from "next/image";
import logo from "../assets/logo.png";
import { ProtectedEmail, ProtectedPhone } from "./ui/ProtectedContact";

const Footer = () => {
  const links = [
    { id: 2, name: "About", url: "#about" },
    { id: 3, name: "Services", url: "#services" },
    { id: 4, name: "Testimonials", url: "#testimonials" },
    { id: 5, name: "Get a Quote", url: "#booknow" },
  ];

  return (
    <div className="bg-[#faf8f8fd] text-black mt-14 rounded-t-3xl flex justify-center items-center w-full">
      <div className="container flex flex-col items-center">
        <div className="logo">
          <Image width={150} height={150} src={logo} alt="GS Cleaning - Professional Cleaning Services Logo" />
        </div>
        <p className="sm:text-3xl text-xl font-bold sm:text-left -translate-y-8">
          GS Cleaning - Professional Cleaning Services
        </p>
        <span className="text-sm text-gray-700 -translate-y-6">
          Shine Brighter with Us
        </span>
        <div className="flex flex-wrap justify-center items-center w-full">
          {/* Company details */}
          <div className="py-8 px-4">
            <Link
              className="flex items-center gap-1 justify-center"
              href="https://gscleaners.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGlobeAmericas />
              gscleaners.org
            </Link>
            <div className="flex items-center gap-1 mt-3">
              <FaMailBulk />
              <ProtectedEmail />
            </div>
            <div className="flex items-center gap-1 mt-3 justify-center">
              <FaPhone />
              <ProtectedPhone which="primary" />
              <span>/</span>
              <ProtectedPhone which="secondary" />
            </div>
          </div>
          {/* Footer Links */}
          <div className="flex">
            <div className="py-8 px-4">
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.id}>
                    <Link href={link.url} className="hover:underline">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mb-1">
          &copy; {new Date().getFullYear()} GS Cleaning - Professional Cleaning Services
        </div>
        <div className="text-xs text-gray-400 mb-4">
          Restaurant photo by{" "}
          <Link
            href="https://commons.wikimedia.org/wiki/File:Table_set_for_dining_in_a_modern_restaurant_interior_with_wooden_walls_and_elegant_decor.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Shixart1985
          </Link>
          , licensed CC BY 2.0
        </div>
      </div>
    </div>
  );
};

export default Footer;