import { Hero, ServiceCard, Testimonials, FAQ, AnimatedSection } from "@/components";
import { generateFAQSchema } from "@/lib/schema";
import { homepageFAQs } from "@/lib/faq-data";
import Link from "next/link";

// Service data
const services = [
  {
    title: "Pool Cleaning",
    description:
      "Regular pool cleaning to keep your water crystal clear. We skim, vacuum, and brush to maintain a pristine swimming environment.",
    href: "/services/pool-cleaning",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: "Weekly Maintenance",
    description:
      "Comprehensive weekly service including chemical balancing, equipment checks, and cleaning to ensure your pool is always swim-ready.",
    href: "/services/maintenance",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Pool Openings & Closings",
    description:
      "Seasonal pool opening and closing services. We prepare your pool for summer fun and protect it during winter months.",
    href: "/services/openings-closings",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Pool Renovation",
    description:
      "Transform your pool with our renovation services. From resurfacing to equipment upgrades, we bring pools back to life.",
    href: "/services/renovation",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Tile Cleaning",
    description:
      "Professional tile cleaning to remove calcium deposits, algae, and stains. Restore your pool's beautiful appearance.",
    href: "/services/tile-cleaning",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
];

// Service areas
const serviceAreas = [
  "Overland Park",
  "Leawood",
  "Olathe",
  "Prairie Village",
  "Shawnee",
  "Lenexa",
  "Kansas City",
  "Mission",
];

export default function HomePage() {
  return (
    <>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(homepageFAQs)),
        }}
      />

      {/* Hero Section */}
      <Hero
        title="Professional Pool Cleaning Services in Kansas City"
        subtitle="Trusted by 500+ Happy Pool Owners"
        description="Keep your pool crystal clear all season long. Expert pool cleaning, maintenance, and repair services for Overland Park, Johnson County, and the KC metro area."
        primaryCTA={{ text: "Get Free Quote", href: "/contact" }}
        secondaryCTA={{ text: "Our Services", href: "/services" }}
        isHomepage={true}
      />

      {/* Services Section */}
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
              From routine cleaning to complete renovations, we offer comprehensive pool services
              to keep your pool in perfect condition.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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

          <AnimatedSection className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sky-600 font-semibold hover:text-sky-700 transition-colors"
            >
              View All Services
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right">
              <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                The Pool Cleaning KC Difference
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                With over 15 years of experience serving Johnson County, we&apos;ve built our reputation
                on reliability, expertise, and exceptional customer service. Here&apos;s what sets us apart:
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "Licensed & Insured",
                    description: "Fully licensed professionals with comprehensive insurance coverage for your peace of mind.",
                  },
                  {
                    title: "Experienced Technicians",
                    description: "Our team has 15+ years of experience handling pools of all types and sizes.",
                  },
                  {
                    title: "Reliable Service",
                    description: "We show up on time, every time. Consistent, dependable service you can count on.",
                  },
                  {
                    title: "Fair Pricing",
                    description: "Competitive rates with no hidden fees. Transparent pricing on all services.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <div className="relative">
                <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-6">Ready for a Cleaner Pool?</h3>
                  <ul className="space-y-4 mb-8">
                    {[
                      "Free, no-obligation quotes",
                      "Same-day response guaranteed",
                      "Flexible scheduling options",
                      "Satisfaction guaranteed",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-3">
                    <Link
                      href="/contact"
                      className="block w-full text-center bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-6 py-4 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all"
                    >
                      Get Your Free Quote
                    </Link>
                    <a
                      href="tel:913-270-0518"
                      className="block w-full text-center bg-white/20 text-white font-semibold px-6 py-4 rounded-xl hover:bg-white/30 transition-all"
                    >
                      Call (913) 270-0518
                    </a>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-400 rounded-full opacity-20 blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-sky-400 rounded-full opacity-20 blur-2xl" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Service Areas */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-sky-600 font-semibold text-sm uppercase tracking-wider">
              Service Areas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Proudly Serving Johnson County & KC Metro
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We provide professional pool services throughout the Kansas City metropolitan area,
              with a focus on Johnson County communities.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {serviceAreas.map((area, index) => (
              <AnimatedSection key={area} delay={index * 0.05}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md hover:border-sky-200 transition-all">
                  <svg className="w-8 h-8 text-sky-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="font-semibold text-gray-900">{area}</h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ
        faqs={homepageFAQs}
        title="Frequently Asked Questions"
        subtitle="Got Questions?"
      />

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-sky-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready for a Crystal Clear Pool?
            </h2>
            <p className="text-sky-100 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied pool owners in the Kansas City area. Get your free quote today
              and experience the Pool Cleaning KC difference.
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
                className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/30 transition-all text-lg"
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
