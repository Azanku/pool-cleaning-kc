import type { Metadata } from "next";
import { Hero, AnimatedSection, FAQ } from "@/components";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pool Renovation & Repair Services",
  description:
    "Pool renovation and repair services in Overland Park & Kansas City. Resurfacing, tile replacement, equipment upgrades & more. Call 913-270-0518.",
  keywords: [
    "pool renovation Overland Park",
    "pool repair Kansas City",
    "pool resurfacing",
    "pool remodeling",
    "pool equipment repair",
  ],
  alternates: {
    canonical: "/services/renovation",
  },
};

const services = [
  {
    title: "Pool Resurfacing",
    description: "Restore your pool's beauty with new plaster, pebble, or quartz finishes. We offer a variety of colors and textures.",
  },
  {
    title: "Tile Replacement",
    description: "Replace cracked, faded, or outdated tiles with modern, durable options that enhance your pool's appearance.",
  },
  {
    title: "Coping Repair",
    description: "Fix or replace damaged pool coping to ensure safety and improve the look of your pool's edge.",
  },
  {
    title: "Equipment Upgrades",
    description: "Upgrade to energy-efficient pumps, heaters, and automation systems for better performance and lower costs.",
  },
  {
    title: "Deck Resurfacing",
    description: "Refresh your pool deck with new coatings, pavers, or stamped concrete for improved safety and aesthetics.",
  },
  {
    title: "Leak Detection & Repair",
    description: "Find and fix pool leaks quickly with our professional detection equipment and repair expertise.",
  },
];

const faqs = [
  {
    question: "How long does a pool renovation typically take?",
    answer: "It depends on the scope of work. Simple repairs may take 1-2 days, while full resurfacing projects typically take 1-2 weeks. Complete renovations with multiple upgrades may take 3-4 weeks. We'll provide a detailed timeline during your consultation.",
  },
  {
    question: "Can I use my pool during renovation?",
    answer: "In most cases, the pool will be drained and inaccessible during renovation. We work efficiently to minimize downtime and get you back in the water as soon as possible.",
  },
  {
    question: "How often should a pool be resurfaced?",
    answer: "Traditional plaster typically lasts 7-10 years, while pebble and quartz finishes can last 15-20 years with proper care. Signs you need resurfacing include roughness, staining, or visible deterioration.",
  },
  {
    question: "Do you offer financing for larger projects?",
    answer: "Yes, we offer financing options for larger renovation projects. Contact us to discuss payment plans that work for your budget.",
  },
];

export default function RenovationPage() {
  return (
    <>
      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: "Home", url: "https://poolcleaningkc.com" },
              { name: "Services", url: "https://poolcleaningkc.com/services" },
              { name: "Renovation", url: "https://poolcleaningkc.com/services/renovation" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: "Pool Renovation and Repair Service",
              description: "Professional pool renovation services including resurfacing, tile replacement, equipment upgrades, and structural repairs.",
              url: "https://poolcleaningkc.com/services/renovation",
            })
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Pool Renovation & Repair Services"
        subtitle="Transform Your Pool"
        description="Bring your pool back to life with our expert renovation services. From resurfacing to complete remodels, we transform tired pools into stunning backyard oases."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        showPhone={true}
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Renovation & Repair Options
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Whether you need a simple repair or a complete transformation, we have the expertise
              to handle projects of any size.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 h-full hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              How We Work
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Consultation", description: "Free on-site evaluation and discussion of your vision" },
              { step: "2", title: "Design & Quote", description: "Detailed proposal with options, pricing, and timeline" },
              { step: "3", title: "Renovation", description: "Expert execution with minimal disruption to your home" },
              { step: "4", title: "Enjoy", description: "Your transformed pool, ready for years of enjoyment" },
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-sky-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Pool?
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Don&apos;t settle for an outdated or damaged pool. Our renovation experts can help you
                create the backyard oasis you&apos;ve always dreamed of.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Free on-site consultations",
                  "Detailed written estimates",
                  "Quality materials & workmanship",
                  "Experienced, professional team",
                  "Satisfaction guaranteed",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-white">
                    <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-8 py-4 rounded-full hover:from-amber-600 hover:to-orange-600 transition-all"
                >
                  Schedule Consultation
                </Link>
                <a
                  href="tel:913-270-0518"
                  className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/30 transition-all"
                >
                  Call (913) 270-0518
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6">What to Expect</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Quick Response</h4>
                      <p className="text-gray-300 text-sm">We&apos;ll schedule your consultation within 48 hours</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Detailed Proposal</h4>
                      <p className="text-gray-300 text-sm">Clear pricing with no hidden fees or surprises</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Quality Guarantee</h4>
                      <p className="text-gray-300 text-sm">Workmanship warranty on all renovation projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ faqs={faqs} title="Renovation FAQ" subtitle="Common Questions" />
    </>
  );
}

