import { ContactForm } from "@/components/shop/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | Trey Connect",
  description:
    "Get in touch with Trey Connect. We deal in smartphones, laptops, computers and all electronic gadgets in Nairobi, Kenya.",
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email Us",
    value: "connect.trey@gmail.com",
    href: "mailto:connect.trey@gmail.com",
    description: "We reply within 24 hours",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+254 110 698 857",
    secondValue: "+254 719 395 740",
    href: "tel:+254110698857",
    description: "Mon – Sat, 8am to 7pm",
  },
  {
    icon: MapPin,
    label: "Find Us",
    value: "Nairobi, Kenya",
    href: "https://maps.google.com/?q=Nairobi,Kenya",
    description: "Visit our store",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Sat: 8am – 7pm",
    secondValue: "Sun: 10am – 4pm",
    description: "We are open most days",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-[var(--accent)] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Get In Touch
          </h1>
          <p className="text-blue-100 text-lg">
            Connect · Buy · Upgrade
          </p>
          <p className="text-blue-100 text-sm mt-2 max-w-xl mx-auto">
            Dealers in all electronic gadgets — Smartphones, Laptops, Computers and more.
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Contact Form — takes 3 cols */}
          <div className="lg:col-span-3">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[var(--foreground)] mb-1">
                Send Us a Message
              </h2>
              <p className="text-sm text-[var(--foreground-secondary)] mb-6">
                Fill in the form below and we&apos;ll get back to you as soon as possible.
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Contact Info — takes 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div>
              <h2 className="text-xl font-bold text-[var(--foreground)] mb-1">
                Contact Information
              </h2>
              <p className="text-sm text-[var(--foreground-secondary)] mb-6">
                Prefer to reach us directly? Here&apos;s how.
              </p>
            </div>

            {contactDetails.map(({ icon: Icon, label, value, secondValue, href, description }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-4 bg-[var(--card)] border border-[var(--border)] rounded-xl hover:border-[var(--accent)] transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[var(--accent)]/10 group-hover:bg-[var(--accent)] transition-colors flex-shrink-0">
                  <Icon className="h-5 w-5 text-[var(--accent)] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wider">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-[var(--foreground)]">{value}</p>
                  )}
                  {secondValue && (
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {secondValue}
                    </p>
                  )}
                  <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{description}</p>
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/254110698857"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold text-sm transition-colors mt-2"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}