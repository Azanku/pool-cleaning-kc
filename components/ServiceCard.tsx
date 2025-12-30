"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  index?: number;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  index = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link href={href} className="group block h-full">
        <div className="relative h-full bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group-hover:-translate-y-1">
          {/* Background Gradient on Hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Content */}
          <div className="relative">
            {/* Icon */}
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-5 shadow-lg group-hover:shadow-sky-500/25 transition-shadow">
              {icon}
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
              {title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-4 leading-relaxed">
              {description}
            </p>

            {/* Link Arrow */}
            <div className="flex items-center gap-2 text-sky-600 font-semibold">
              <span>Learn More</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Compact version for listing
export function ServiceCardCompact({
  title,
  description,
  icon,
  href,
}: ServiceCardProps) {
  return (
    <Link href={href} className="group flex gap-4 p-4 rounded-xl hover:bg-sky-50 transition-colors">
      <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 group-hover:text-sky-600 transition-colors">
          {title}
        </h4>
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
      </div>
    </Link>
  );
}

