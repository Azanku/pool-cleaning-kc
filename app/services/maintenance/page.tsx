import type { Metadata } from "next";
import { Hero, AnimatedSection, FAQ } from "@/components";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/schema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pool Maintenance Services",
  description:
    "Weekly pool maintenance in Overland Park & Kansas City. Chemical balancing, equipment checks, cleaning & more. Reliable service. Call 913-270-0518.",
  keywords: [
    "pool maintenance Overland Park",
    "weekly pool service Kansas City",
    "pool chemical service",
    "pool equipment maintenance",
  ],
  alternates: {
    canonical: "/services/maintenance",
  },
};

const maintenanceIncludes = [
  {
    title: "Chemical Balancing",
    description: "Test and adjust pH, chlorine, alkalinity, and stabilizer levels for safe, comfortable water.",
  },
  {
    title: "Equipment Inspection",
    description: "Check pump, filter, heater, and other equipment for proper operation and early signs of wear.",
  },
  {
    title: "Complete Cleaning",
    description: "Skim surface, vacuum floor, brush walls, empty baskets, and clean waterline tiles.",
  },
  {
    title: "Filter Service",
    description: "Clean or backwash filters as needed to maintain optimal water flow and clarity.",
  },
  {
    title: "Water Level Check",
    description: "Monitor and advise on water levels to protect your pump and ensure proper skimmer function.",
  },
  {
    title: "Service Report",
    description: "Receive a detailed report after each visit with chemical readings and any recommendations.",
  },
];

const plans = [
  {
    name: "Essential",
    description: "Perfect for pool owners who want basic maintenance",
    features: ["Weekly chemical testing", "Chemical balancing", "Surface skimming", "Basic equipment check"],
  },
  {
    name: "Premium",
    description: "Our most popular comprehensive maintenance plan",
    features: ["Everything in Essential", "Full pool vacuuming", "Wall & tile brushing", "Filter cleaning", "Detailed service reports"],
    popular: true,
  },
  {
    name: "Complete Care",
    description: "All-inclusive pool care with priority service",
    features: ["Everything in Premium", "Equipment maintenance", "Priority scheduling", "Emergency support", "Seasonal openings/closings included"],
  },
];

const faqs = [
  {
    question: "How often do you recommend maintenance visits?",
    answer: "We recommend weekly maintenance during the swimming season for optimal water quality. This frequency ensures proper chemical balance, prevents algae growth, and keeps your pool swim-ready at all times.",
  },
  {
    question: "What happens if I need to reschedule a visit?",
    answer: "We understand schedules change. Just let us know 24 hours in advance and we'll reschedule your visit at no charge. For Premium and Complete Care customers, we offer flexible scheduling options.",
  },
  {
    question: "Do I need to be home during service visits?",
    answer: "No, you don't need to be home. Most of our customers provide gate or access codes so we can service the pool while they're away. We'll leave a service report after each visit.",
  },
];

export default function MaintenancePage() {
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
              { name: "Maintenance", url: "https://poolcleaningkc.com/services/maintenance" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateServiceSchema({
              name: "Pool Maintenance Service",
              description: "Comprehensive weekly pool maintenance including chemical balancing, equipment inspection, and complete cleaning services.",
              url: "https://poolcleaningkc.com/services/maintenance",
            })
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Weekly Pool Maintenance Services"
        subtitle="Hassle-Free Pool Care"
        description="Enjoy a perfect pool without the work. Our weekly maintenance service handles all the testing, balancing, and cleaning so you can focus on what matters—enjoying your pool."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        showPhone={true}
      />

      {/* What's Included */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Comprehensive Care
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              What Our Maintenance Includes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Every visit includes a thorough inspection and service of your entire pool system.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {maintenanceIncludes.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-full">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Plans */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Choose Your Plan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Maintenance Plans
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Select the level of service that&apos;s right for your pool and lifestyle.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className={`relative bg-white rounded-2xl p-6 md:p-8 h-full ${plan.popular ? "ring-2 ring-sky-500 shadow-xl" : "shadow-lg border border-gray-100"}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center font-semibold px-6 py-3 rounded-lg transition-all ${plan.popular ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-600 hover:to-blue-700" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`}
                  >
                    Get Quote
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-8">
            <p className="text-gray-600">
              Not sure which plan is right for you?{" "}
              <Link href="/contact" className="text-sky-600 font-semibold hover:text-sky-700">
                Contact us for a free consultation
              </Link>
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <FAQ faqs={faqs} title="Maintenance FAQ" subtitle="Common Questions" />

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-sky-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start Your Maintenance Plan Today
            </h2>
            <p className="text-sky-100 text-lg mb-8">
              Join hundreds of satisfied pool owners who trust us for their weekly maintenance.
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

