import type { Metadata } from "next";
import { Hero, ServiceCard, AnimatedSection } from "@/components";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pool Services",
  description:
    "Complete pool services in Overland Park & Kansas City: cleaning, maintenance, openings/closings, renovation, tile cleaning. Licensed & insured professionals.",
  keywords: [
    "pool services Overland Park",
    "pool cleaning services",
    "pool maintenance Kansas City",
    "pool opening closing",
    "pool renovation",
  ],
  alternates: {
    canonical: "/services",
  },
};

const services = [
  {
    title: "Pool Cleaning",
    description:
      "Professional pool cleaning services to keep your water crystal clear. We skim, vacuum, brush walls, and ensure your pool is pristine and inviting. Regular cleaning prevents algae growth and maintains proper water chemistry.",
    href: "/services/pool-cleaning",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    features: ["Debris removal", "Vacuuming", "Wall brushing", "Tile cleaning", "Filter cleaning"],
  },
  {
    title: "Weekly Maintenance",
    description:
      "Comprehensive weekly pool maintenance to ensure your pool is always swim-ready. Our technicians check and balance chemicals, inspect equipment, and perform all necessary cleaning tasks.",
    href: "/services/maintenance",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["Chemical balancing", "Equipment checks", "Weekly cleaning", "Service reports", "Priority scheduling"],
  },
  {
    title: "Pool Openings & Closings",
    description:
      "Seasonal pool opening and closing services to prepare your pool for summer fun and protect it during winter. We handle everything from cover removal to winterization.",
    href: "/services/openings-closings",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    features: ["Cover installation/removal", "Equipment prep", "Chemical treatment", "System inspection", "Winterization"],
  },
  {
    title: "Pool Renovation",
    description:
      "Transform your outdated pool into a backyard oasis. From resurfacing to complete remodels, we bring pools back to life with expert craftsmanship and quality materials.",
    href: "/services/renovation",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    features: ["Resurfacing", "Tile replacement", "Equipment upgrades", "Deck repair", "Custom features"],
  },
  {
    title: "Tile Cleaning",
    description:
      "Professional tile cleaning to remove calcium deposits, algae, and stains. Restore your pool's beautiful appearance with our specialized cleaning techniques.",
    href: "/services/tile-cleaning",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    features: ["Calcium removal", "Algae treatment", "Grout cleaning", "Stain removal", "Sealing options"],
  },
];

const processSteps = [
  {
    step: "1",
    title: "Free Consultation",
    description: "Contact us for a free, no-obligation assessment of your pool's needs.",
  },
  {
    step: "2",
    title: "Custom Quote",
    description: "We'll provide a detailed quote tailored to your specific requirements.",
  },
  {
    step: "3",
    title: "Schedule Service",
    description: "Choose a time that works for you. We offer flexible scheduling options.",
  },
  {
    step: "4",
    title: "Expert Service",
    description: "Our trained technicians deliver professional, thorough pool care.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: "Home", url: "https://poolcleaningkc.com" },
              { name: "Services", url: "https://poolcleaningkc.com/services" },
            ])
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Professional Pool Services"
        subtitle="Complete Pool Care Solutions"
        description="From routine maintenance to complete renovations, we offer comprehensive pool services to keep your pool in perfect condition all year round."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        showPhone={true}
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Our Pool Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We provide a full range of pool services to meet all your needs. Click on any service
              to learn more about how we can help.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                href={service.href}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Simple Process, Outstanding Results
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Getting started with Pool Cleaning KC is easy. Here&apos;s how we work together to keep
              your pool perfect.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((item, index) => (
              <AnimatedSection key={item.step} delay={index * 0.1}>
                <div className="relative text-center">
                  {/* Step Number */}
                  <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
                    {item.step}
                  </div>
                  {/* Connector Line */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-sky-200" />
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-sky-900 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Serving Johnson County & Beyond
                </h2>
                <p className="text-gray-300 text-lg mb-6">
                  We proudly serve pool owners throughout the Kansas City metropolitan area.
                  Our service area includes:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {["Overland Park", "Leawood", "Olathe", "Prairie Village", "Shawnee", "Lenexa", "Kansas City", "Mission"].map((area) => (
                    <div key={area} className="flex items-center gap-2 text-white">
                      <svg className="w-5 h-5 text-sky-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2} className="text-center lg:text-right">
                <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <h3 className="text-2xl font-bold text-white mb-4">Not Sure What You Need?</h3>
                  <p className="text-gray-300 mb-6">
                    Let us assess your pool and recommend the best service for your needs.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-8 py-4 rounded-full hover:from-amber-600 hover:to-orange-600 transition-all"
                  >
                    Get Free Assessment
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Contact us today for a free quote. We&apos;ll assess your pool and provide a customized
              service plan that fits your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-8 py-4 rounded-full hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg text-lg"
              >
                Get Free Quote
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="tel:913-270-0518"
                className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg text-lg border border-gray-200"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (913) 270-0518
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

