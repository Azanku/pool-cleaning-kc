import type { Metadata } from "next";
import { Hero, AnimatedSection, FAQ } from "@/components";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pool Tile Cleaning Services",
  description:
    "Professional pool tile cleaning in Overland Park & Kansas City. Remove calcium, algae & stains. Restore your pool's beauty. Call 913-270-0518.",
  keywords: [
    "pool tile cleaning Overland Park",
    "calcium removal pool",
    "pool tile restoration Kansas City",
    "pool waterline cleaning",
  ],
  alternates: {
    canonical: "/services/tile-cleaning",
  },
};

const benefits = [
  {
    title: "Remove Calcium Deposits",
    description: "We eliminate stubborn calcium scale that makes your tile look dull and neglected.",
  },
  {
    title: "Eliminate Algae & Stains",
    description: "Professional cleaning removes algae, mineral stains, and discoloration.",
  },
  {
    title: "Restore Original Beauty",
    description: "Bring back the vibrant colors and shine of your pool tile.",
  },
  {
    title: "Protect Your Investment",
    description: "Regular cleaning extends the life of your tile and prevents permanent damage.",
  },
  {
    title: "Improve Pool Appearance",
    description: "Clean tiles dramatically enhance the overall look of your pool area.",
  },
  {
    title: "Safe Cleaning Methods",
    description: "We use pool-safe, environmentally responsible cleaning solutions.",
  },
];

const faqs = [
  {
    question: "What causes the white buildup on my pool tile?",
    answer: "The white crusty buildup is calcium scale, caused by hard water and chemical imbalances. It forms at the waterline where water evaporates and leaves mineral deposits behind. Regular cleaning and proper water chemistry help prevent it.",
  },
  {
    question: "How often should pool tile be professionally cleaned?",
    answer: "We recommend professional tile cleaning every 1-2 years for most pools, depending on your water chemistry and usage. Pools with harder water or higher calcium levels may need more frequent cleaning.",
  },
  {
    question: "Will tile cleaning damage my pool tiles?",
    answer: "Not when done properly. Our technicians use appropriate cleaning methods and solutions based on your tile type. We never use harsh abrasives or acids that could damage the tile or grout.",
  },
  {
    question: "How long does tile cleaning take?",
    answer: "Most residential pool tile cleaning jobs take 2-4 hours, depending on the pool size and amount of buildup. We can provide a time estimate during your consultation.",
  },
];

export default function TileCleaningPage() {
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
              { name: "Tile Cleaning", url: "https://poolcleaningkc.com/services/tile-cleaning" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: "Pool Tile Cleaning Service",
              description: "Professional pool tile cleaning to remove calcium deposits, algae, and stains, restoring the beauty of your pool tiles.",
              url: "https://poolcleaningkc.com/services/tile-cleaning",
            })
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Professional Pool Tile Cleaning"
        subtitle="Restore Your Pool's Beauty"
        description="Remove stubborn calcium deposits, algae, and stains from your pool tile. Our professional cleaning restores your tile's original beauty and protects it for years to come."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        showPhone={true}
      />

      {/* Problem & Solution */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
                The Problem
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Dirty Pool Tiles Are More Than Ugly
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  Over time, pool tiles accumulate calcium deposits, algae, and mineral stains that
                  make your pool look neglected. This buildup doesn&apos;t just affect appearance—it can
                  actually damage your tile if left untreated.
                </p>
                <p>
                  DIY cleaning methods often fall short. Household cleaners aren&apos;t strong enough to
                  remove calcium scale, and improper techniques can damage tiles or grout. That&apos;s
                  where professional tile cleaning makes the difference.
                </p>
                <p>
                  Our specialized equipment and professional-grade solutions remove even the toughest
                  buildup, restoring your tiles to like-new condition.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Signs You Need Tile Cleaning</h3>
                <ul className="space-y-4">
                  {[
                    "White, crusty buildup at the waterline",
                    "Green or black algae stains on tiles",
                    "Dull, discolored tile surfaces",
                    "Rough texture on normally smooth tiles",
                    "Visible mineral deposits or rings",
                  ].map((sign, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white text-sky-600 font-semibold px-6 py-3 rounded-lg hover:bg-sky-50 transition-all"
                  >
                    Get Free Assessment
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Why Choose Professional Tile Cleaning
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-full">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Our Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              How We Clean Your Pool Tiles
            </h2>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto">
            {[
              {
                step: "1",
                title: "Assessment",
                description: "We inspect your tiles to determine the type of buildup and the best cleaning approach.",
              },
              {
                step: "2",
                title: "Preparation",
                description: "Lower water level if needed and prepare the tile surface for cleaning.",
              },
              {
                step: "3",
                title: "Deep Cleaning",
                description: "Apply professional solutions and use specialized techniques to remove all buildup.",
              },
              {
                step: "4",
                title: "Final Polish",
                description: "Rinse thoroughly and polish tiles for a brilliant, like-new finish.",
              },
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ faqs={faqs} title="Tile Cleaning FAQ" subtitle="Common Questions" />

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-sky-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready for Sparkling Clean Tiles?
            </h2>
            <p className="text-sky-100 text-lg mb-8">
              Get a free quote for professional tile cleaning today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-8 py-4 rounded-full hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg text-lg"
              >
                Get Free Quote
              </Link>
              <a
                href="tel:913-270-0518"
                className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/30 transition-all text-lg"
              >
                Call (913) 270-0518
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

