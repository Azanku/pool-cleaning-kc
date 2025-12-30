import type { Metadata } from "next";
import { Hero, AnimatedSection, FAQ } from "@/components";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pool Cleaning Services",
  description:
    "Professional pool cleaning services in Overland Park & Kansas City. Crystal clear water guaranteed. Skimming, vacuuming, brushing & chemical balancing. Call 913-270-0518.",
  keywords: [
    "pool cleaning Overland Park",
    "pool cleaning service Kansas City",
    "swimming pool cleaning",
    "pool skimming",
    "pool vacuuming",
  ],
  alternates: {
    canonical: "/services/pool-cleaning",
  },
};

const features = [
  {
    title: "Surface Skimming",
    description: "Remove leaves, insects, and floating debris from the water surface.",
  },
  {
    title: "Vacuuming",
    description: "Thoroughly vacuum the pool floor and walls to remove settled debris.",
  },
  {
    title: "Wall & Tile Brushing",
    description: "Brush walls and tiles to prevent algae buildup and calcium deposits.",
  },
  {
    title: "Filter Cleaning",
    description: "Clean or backwash filters to ensure optimal water circulation.",
  },
  {
    title: "Basket Emptying",
    description: "Empty skimmer and pump baskets to maintain proper water flow.",
  },
  {
    title: "Chemical Testing",
    description: "Test and balance pH, chlorine, and other chemical levels.",
  },
];

const faqs = [
  {
    question: "How often should I have my pool professionally cleaned?",
    answer: "We recommend weekly professional cleaning during the swimming season for optimal results. This frequency keeps your water chemistry balanced, prevents algae growth, and ensures your pool is always ready for use.",
  },
  {
    question: "What's included in a standard pool cleaning service?",
    answer: "Our standard cleaning includes skimming the surface, vacuuming the floor, brushing walls and tiles, emptying baskets, checking and cleaning filters, and testing/balancing water chemistry.",
  },
  {
    question: "Can you clean a green or algae-filled pool?",
    answer: "Absolutely! We specialize in pool recovery services. Our team can transform a green, neglected pool back to crystal clear condition, typically within a few days depending on severity.",
  },
];

export default function PoolCleaningPage() {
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
              { name: "Pool Cleaning", url: "https://poolcleaningkc.com/services/pool-cleaning" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: "Pool Cleaning Service",
              description: "Professional pool cleaning services including skimming, vacuuming, brushing, and chemical balancing for residential pools in the Kansas City area.",
              url: "https://poolcleaningkc.com/services/pool-cleaning",
            })
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Professional Pool Cleaning Services"
        subtitle="Crystal Clear Water Guaranteed"
        description="Keep your pool sparkling clean with our thorough cleaning services. We handle everything from surface skimming to deep cleaning, ensuring your pool is always swim-ready."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        showPhone={true}
      />

      {/* Service Details */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
                What We Do
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Complete Pool Cleaning Services
              </h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  A clean pool isn&apos;t just about aesthetics—it&apos;s about health and safety. Our
                  professional pool cleaning services ensure your water is crystal clear, properly
                  balanced, and safe for your family to enjoy.
                </p>
                <p>
                  Our trained technicians use professional-grade equipment and proven techniques to
                  remove debris, prevent algae growth, and maintain optimal water chemistry. Whether
                  you need a one-time deep clean or regular service, we&apos;ve got you covered.
                </p>
                <p>
                  Every cleaning includes a thorough inspection of your pool&apos;s condition. We&apos;ll
                  alert you to any potential issues before they become expensive problems.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">What&apos;s Included</h3>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-sky-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Professional Pool Cleaning?
            </h2>
            <p className="text-sky-100 max-w-2xl mx-auto text-lg">
              While DIY cleaning might seem tempting, professional service offers significant advantages.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Save Time",
                description: "Spend your weekends enjoying your pool, not cleaning it.",
              },
              {
                title: "Better Results",
                description: "Professional equipment and expertise deliver superior cleaning.",
              },
              {
                title: "Prevent Problems",
                description: "Regular pro service catches issues before they become costly repairs.",
              },
            ].map((benefit, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sky-100">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ faqs={faqs} title="Pool Cleaning FAQ" subtitle="Common Questions" />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready for a Sparkling Clean Pool?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Get a free quote for professional pool cleaning services today.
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
                className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg text-lg border border-gray-200"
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

