import type { Metadata } from "next";
import { Hero, ContactForm, AnimatedSection } from "@/components";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Pool Cleaning KC for a free quote. Call 913-270-0518 or fill out our form. Serving Overland Park, Johnson County & Kansas City metro.",
  keywords: [
    "contact pool cleaning KC",
    "pool service quote",
    "pool cleaning Overland Park",
    "pool maintenance quote Kansas City",
  ],
  alternates: {
    canonical: "/contact",
  },
};

const contactInfo = [
  {
    title: "Phone",
    value: "(913) 270-0518",
    href: "tel:913-270-0518",
    description: "Mon-Fri 8am-6pm, Sat 9am-2pm",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: "Email",
    value: "info@poolcleaningkc.com",
    href: "mailto:info@poolcleaningkc.com",
    description: "We respond within 24 hours",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Location",
    value: "Overland Park, KS",
    href: null,
    description: "Serving Johnson County & KC Metro",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const businessHours = [
  { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbSchema([
              { name: "Home", url: "https://poolcleaningkc.com" },
              { name: "Contact", url: "https://poolcleaningkc.com/contact" },
            ])
          ),
        }}
      />

      {/* Hero */}
      <Hero
        title="Contact Pool Cleaning KC"
        subtitle="Get Your Free Quote Today"
        description="Ready for a crystal clear pool? Contact us for a free, no-obligation quote. We'll respond within 24 hours."
        showPhone={true}
      />

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection>
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Request a Free Quote
                </h2>
                <p className="text-gray-600 mb-6">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection delay={0.2}>
              <div className="space-y-8">
                {/* Contact Cards */}
                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-xl p-6 flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sky-600 hover:text-sky-700 font-medium text-lg"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-gray-900 font-medium text-lg">{item.value}</p>
                        )}
                        <p className="text-gray-500 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Business Hours */}
                <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-sky-900 rounded-xl p-6 text-white">
                  <h3 className="font-bold text-xl mb-4">Business Hours</h3>
                  <div className="space-y-3">
                    {businessHours.map((item, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="text-gray-300">{item.day}</span>
                        <span className="font-medium">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="text-gray-300 text-sm">
                      Emergency services available 24/7 for existing customers.
                    </p>
                  </div>
                </div>

                {/* Quick Call CTA */}
                <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
                  <h3 className="font-bold text-gray-900 mb-2">Need Immediate Assistance?</h3>
                  <p className="text-gray-600 mb-4">
                    Call us directly for the fastest response.
                  </p>
                  <a
                    href="tel:913-270-0518"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Call (913) 270-0518
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Service Area
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We proudly serve Overland Park, Leawood, Olathe, Prairie Village, and the
              greater Kansas City metropolitan area.
            </p>
          </AnimatedSection>

          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d198990.37291055!2d-94.81154725!3d38.9821534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87c0bb87fc91c1cd%3A0xf200f6f0dc5b8f8!2sOverland%20Park%2C%20KS!5e0!3m2!1sen!2sus!4v1703962800000!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pool Cleaning KC Service Area Map"
              className="w-full"
            />
          </div>

          <AnimatedSection className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Overland Park", "Leawood", "Olathe", "Prairie Village", "Shawnee", "Lenexa", "Kansas City", "Mission"].map((area) => (
              <div
                key={area}
                className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-100"
              >
                <span className="text-gray-900 font-medium">{area}</span>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

