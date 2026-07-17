"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const clientSites = [
  {
    name: "Foy's Irish Bar & Grill",
    description:
      "Maintained dining areas, kitchen, floors, and washrooms while performing full commercial cleaning duties.",
  },
  {
    name: "BC Liquor Store (Broadway & Lillooet)",
    description:
      "Cleaned retail areas, staff rooms, entrances, and washrooms using commercial cleaning equipment.",
  },
  {
    name: "Aurum Event Centre",
    description:
      "Prepared and restored event spaces through floor care, waste removal, and sanitation before and after events.",
  },
  {
    name: "Solly's Bagelry",
    description:
      "Maintained food service areas, customer seating, washrooms, and floors while following hygiene standards.",
  },
  {
    name: "Avenue Road",
    description:
      "Cleaned commercial office and showroom spaces including floors, kitchens, common areas, and washrooms.",
  },
  {
    name: "Scotiabank Theatre Vancouver",
    description:
      "Cleaning 9 cinema halls, washrooms, and shared theatre spaces on an ongoing basis since June 2026.",
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const textVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" },
    }),
  };

  return (
    <div className="bg-white w-full overflow-hidden" id="experience">
      <div
        ref={sectionRef}
        className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-20"
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={textVariant}
          className="mb-12 text-center"
        >
          <button className="px-5 py-1 bg-gray-100 rounded-xl text-yellow-500 font-semibold mb-4">
            Our Experience
          </button>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-800">
            Trusted Commercial Cleaning Experience
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-neutral-600">
            Since 2023, our team has provided commercial cleaning services
            across Metro Vancouver, BC as part of Empire Facility Services —
            servicing restaurants, retail stores, event venues, offices, and
            entertainment facilities.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={textVariant}
          className="mb-10 rounded-2xl bg-[#fdf7f3] p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-3">
            <h3 className="text-xl font-bold text-neutral-800">
              Empire Facility Services
            </h3>
            <span className="text-sm font-medium text-yellow-600">
              2023 – Present
            </span>
          </div>
          <p className="text-sm text-neutral-500 mb-4">
            Commercial Cleaner · Metro Vancouver, BC
          </p>
          <ul className="list-disc list-inside space-y-2 text-neutral-700 text-sm md:text-base">
            <li>
              Cleaned and sanitized restaurants, event venues, retail stores,
              offices, and commercial facilities.
            </li>
            <li>
              Performed mopping, sweeping, vacuuming, dusting, garbage
              removal, washroom cleaning, and restocking of supplies.
            </li>
            <li>
              Operated commercial floor cleaning equipment safely and
              efficiently.
            </li>
            <li>
              Maintained high standards of cleanliness while following
              workplace health and safety procedures.
            </li>
            <li>
              Worked independently and as part of a team to complete cleaning
              schedules on time.
            </li>
          </ul>
        </motion.div>

        <motion.h3
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={textVariant}
          className="text-xl font-bold text-neutral-800 mb-6"
        >
          Client Sites Serviced
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientSites.map((site, index) => (
            <motion.div
              key={site.name}
              custom={index}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={cardVariant}
              className="group rounded-2xl bg-gradient-to-b from-neutral-50 to-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 h-full"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="h-2 w-2 rounded-full bg-yellow-400 group-hover:scale-125 transition-transform duration-300" />
                <h4 className="font-bold text-neutral-800">{site.name}</h4>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {site.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
