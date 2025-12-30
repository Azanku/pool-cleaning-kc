"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  index?: number;
  image?: string;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  index = 0,
  image,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link href={href} className="group block h-full">
        <div className="relative h-full bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:-translate-y-2">
          {/* Image Section */}
          {image ? (
            <div className="relative h-48 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              {/* Icon overlay */}
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-sky-600 shadow-lg">
                {icon}
              </div>
            </div>
          ) : (
            <div className="relative h-48 bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 overflow-hidden">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <pattern id={`waves-${index}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="10" cy="10" r="2" fill="white" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill={`url(#waves-${index})`} />
                </svg>
              </div>
              {/* Water wave animation */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-16"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg viewBox="0 0 1440 120" className="w-full h-full fill-white/20" preserveAspectRatio="none">
                  <path d="M0,60L60,55C120,50,240,40,360,45C480,50,600,70,720,75C840,80,960,70,1080,60C1200,50,1320,40,1380,35L1440,30L1440,120L0,120Z" />
                </svg>
              </motion.div>
              {/* Icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white border border-white/30">
                <div className="scale-150">{icon}</div>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Title */}
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors">
              {title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-5 leading-relaxed line-clamp-3">
              {description}
            </p>

            {/* Link Arrow */}
            <div className="flex items-center gap-2 text-sky-600 font-semibold">
              <span>Learn More</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300"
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

          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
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
    <Link href={href} className="group flex gap-4 p-5 rounded-2xl hover:bg-sky-50 transition-all border border-transparent hover:border-sky-100 hover:shadow-md">
      <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-lg group-hover:shadow-sky-500/25 transition-shadow">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-gray-900 group-hover:text-sky-600 transition-colors text-lg">
          {title}
        </h4>
        <p className="text-gray-600 line-clamp-2 mt-1">{description}</p>
      </div>
    </Link>
  );
}
