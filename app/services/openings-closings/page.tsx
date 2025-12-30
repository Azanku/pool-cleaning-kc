import type { Metadata } from "next";
import { Hero, AnimatedSection, FAQ } from "@/components";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pool Opening & Closing Services",
  description:
    "Professional pool opening and closing services in Overland Park & Kansas City. Seasonal preparation, winterization & spring startup. Call 913-270-0518.",
  keywords: [
    "pool opening service",
    "pool closing service",
    "pool winterization Kansas City",
    "spring pool opening Overland Park",
  ],
  alternates: {
    canonical: "/services/openings-closings",
  },
};

const openingSteps = [
  "Remove and clean winter cover",
  "Reinstall drain plugs and equipment",
  "Prime and start up pump system",
  "Inspect and clean filter",
  "Test and balance water chemistry",
  "Vacuum and brush pool surfaces",
  "Check all equipment operation",
  "Provide service report and recommendations",
];

const closingSteps = [
  "Lower water level appropriately",
  "Balance water chemistry for winter",
  "Add winterizing chemicals",
  "Blow out and plug all lines",
  "Remove and store ladders/accessories",
  "Drain pump, filter, and heater",
  "Install winter cover securely",
  "Final inspection and documentation",
];

const faqs = [
  {
    question: "When should I open my pool for the season?",
    answer: "In the Kansas City area, we recommend opening your pool in late April to early May, when consistent temperatures reach above 70°F. Opening earlier helps prevent algae growth that can occur in covered pools as temperatures rise.",
  },
  {
    question: "When should I close my pool for winter?",
    answer: "The ideal time to close is late September to mid-October, after temperatures consistently drop below 65°F. Closing at the right time prevents damage from freezing and reduces the chance of algae growth over winter.",
  },
  {
    question: "What happens if I don't properly winterize my pool?",
    answer: "Improper winterization can lead to frozen pipes, cracked equipment, damaged pumps, and extensive algae growth. These issues can cost thousands of dollars to repair. Professional winterization protects your investment.",
  },
  {
    question: "Do you offer packages for both opening and closing?",
    answer: "Yes! We offer seasonal packages that include both opening and closing services at a discounted rate. Maintenance customers receive additional discounts on seasonal services.",
  },
];

export default function OpeningsClosingsPage() {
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
              { name: "Openings & Closings", url: "https://poolcleaningkc.com/services/openings-closings" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: "Pool Opening and Closing Service",
              description: "Professional seasonal pool opening and closing services including winterization, spring startup, and equipment preparation.",
              url: "https://poolcleaningkc.com/services/openings-closings",
            })
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Pool Opening & Closing Services"
        subtitle="Seasonal Pool Care"
        description="Start the season right and protect your pool through winter. Our professional opening and closing services ensure your pool is ready when you are and protected when it's not."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        showPhone={true}
      />

      {/* Opening Service */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
                Spring Opening
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Pool Opening Service
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Get your pool ready for summer fun with our comprehensive opening service. We handle
                everything from removing the cover to balancing the water, so you can dive in as soon
                as the weather warms up.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {openingSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Book Your Opening Early!</h3>
                <p className="text-green-100 mb-6">
                  Spring slots fill up fast. Schedule your pool opening now to secure your preferred date.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Early bird pricing available</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Choose your preferred date</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Discounts for maintenance customers</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-green-600 font-semibold px-6 py-3 rounded-lg hover:bg-green-50 transition-all"
                >
                  Schedule Opening
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Closing Service */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection delay={0.2} className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Protect Your Investment</h3>
                <p className="text-blue-100 mb-6">
                  Proper winterization prevents costly damage from freezing temperatures. Don&apos;t risk it—let the pros handle your pool closing.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Prevents frozen pipe damage</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Protects equipment from winter</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-blue-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Easier opening next spring</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-all"
                >
                  Schedule Closing
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
                Fall Closing
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Pool Closing Service
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Protect your pool through Kansas City&apos;s cold winters with our thorough closing and
                winterization service. We ensure everything is properly prepared to prevent freeze damage.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {closingSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{step}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ faqs={faqs} title="Opening & Closing FAQ" subtitle="Common Questions" />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Schedule Your Seasonal Service
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Book now to secure your preferred date for pool opening or closing.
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

