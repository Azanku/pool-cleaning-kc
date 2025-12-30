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
        youtubeVideoId="W2ycJ1-TotQ"
      />

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white via-sky-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Expert Services
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our Pool <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">Expertise</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-xl leading-relaxed">
              From routine cleaning to complete renovations, we offer comprehensive pool services
              to keep your pool in perfect condition.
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

          <AnimatedSection className="text-center mt-16">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 bg-slate-900 text-white font-bold px-8 py-4 rounded-full hover:bg-slate-800 transition-all shadow-xl text-lg"
            >
              View All Services
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-slate-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="inline-flex items-center gap-2 bg-white/10 text-cyan-400 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-6 border border-white/10">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
                The Pool Cleaning KC <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400">Difference</span>
              </h2>
              <p className="text-gray-300 text-xl mb-10 leading-relaxed">
                With over 15 years of experience serving Johnson County, we&apos;ve built our reputation
                on reliability, expertise, and exceptional customer service.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: "Licensed & Insured",
                    description: "Fully licensed professionals with comprehensive insurance coverage.",
                    icon: "🛡️",
                  },
                  {
                    title: "15+ Years Experience",
                    description: "Expert technicians handling pools of all types and sizes.",
                    icon: "⭐",
                  },
                  {
                    title: "Reliable Service",
                    description: "We show up on time, every time. Dependable and consistent.",
                    icon: "✓",
                  },
                  {
                    title: "Fair Pricing",
                    description: "Competitive rates with no hidden fees. Full transparency.",
                    icon: "💎",
                  },
                ].map((item, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h3 className="font-bold text-white text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <div className="relative">
                <div className="bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-600 rounded-3xl p-10 text-white shadow-2xl shadow-sky-500/20">
                  <div className="absolute -top-6 -right-6 w-20 h-20 bg-amber-400 rounded-2xl flex items-center justify-center shadow-xl">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold mb-8">Ready for a Cleaner Pool?</h3>
                  <ul className="space-y-5 mb-10">
                    {[
                      "Free, no-obligation quotes",
                      "Same-day response guaranteed",
                      "Flexible scheduling options",
                      "100% satisfaction guaranteed",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-4">
                    <Link
                      href="/contact"
                      className="block w-full text-center bg-white text-slate-900 font-bold px-6 py-5 rounded-2xl hover:bg-gray-100 transition-all shadow-xl text-lg"
                    >
                      Get Your Free Quote
                    </Link>
                    <a
                      href="tel:913-270-0518"
                      className="flex items-center justify-center gap-3 w-full text-center bg-white/20 text-white font-bold px-6 py-5 rounded-2xl hover:bg-white/30 transition-all text-lg"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call (913) 270-0518
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Service Areas */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Service Areas
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Proudly Serving <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">KC Metro</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-xl leading-relaxed">
              We provide professional pool services throughout the Kansas City metropolitan area,
              with a focus on Johnson County communities.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {serviceAreas.map((area, index) => (
              <AnimatedSection key={area} delay={index * 0.05}>
                <div className="group bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl hover:border-emerald-200 transition-all hover:-translate-y-1 cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-emerald-500/25 transition-shadow">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-emerald-600 transition-colors">{area}</h3>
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
      <section className="py-24 md:py-40 relative overflow-hidden">
        {/* Background with gradient and pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-blue-600 to-indigo-700">
          {/* Decorative elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjA1IiBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L3N2Zz4=')] opacity-50" />
          </div>
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold mb-8 border border-white/20">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              Limited Time Offer
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Ready for a <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-300">Crystal Clear</span> Pool?
            </h2>
            <p className="text-sky-100 text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
              Join hundreds of satisfied pool owners in the Kansas City area. Get your free quote today
              and experience the Pool Cleaning KC difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold px-10 py-6 rounded-full hover:from-amber-300 hover:to-orange-400 transition-all shadow-2xl shadow-amber-500/30 text-xl"
              >
                Get Free Quote
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="tel:913-270-0518"
                className="inline-flex items-center justify-center gap-3 bg-white text-slate-900 font-bold px-10 py-6 rounded-full hover:bg-gray-100 transition-all shadow-xl text-xl"
              >
                <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
