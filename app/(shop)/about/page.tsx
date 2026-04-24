import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Zap, HeartHandshake, BadgeCheck } from "lucide-react";

export const metadata = {
  title: "About Us | Trey Connect",
  description:
    "Learn about Trey Connect — your trusted dealer in smartphones, laptops, computers and all electronic gadgets in Nairobi, Kenya.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description:
      "Every device we sell is genuine and verified. We stand behind every product with a warranty and after-sale support.",
  },
  {
    icon: Zap,
    title: "Latest Tech",
    description:
      "We stock the newest arrivals from Samsung, Apple, Tecno, Infinix, HP, Dell and more — always up to date.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "From first inquiry to after-sale support, we are with you every step of the way. Your satisfaction is our priority.",
  },
  {
    icon: BadgeCheck,
    title: "Best Prices",
    description:
      "We offer competitive prices without compromising on quality. Ask about our wholesale and bulk order deals.",
  },
];

const stats = [
  { value: "500+", label: "Products in Stock" },
  { value: "10+", label: "Top Brands" },
  { value: "1000+", label: "Happy Customers" },
  { value: "5★", label: "Customer Rating" },
];

const brands = [
  "Samsung", "Apple", "Tecno", "Infinix", "Xiaomi",
  "HP", "Dell", "Lenovo", "Huawei", "Oppo",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">

      {/* ── Hero ── */}
      <section className="bg-[var(--accent)] py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-blue-100 text-sm font-semibold uppercase tracking-widest mb-3">
            Who We Are
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Connect · Buy · Upgrade
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Trey Connect is your trusted one-stop destination for the latest
            smartphones, laptops, computers and all electronic gadgets in
            Nairobi, Kenya.
          </p>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[var(--card)] border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-black text-[var(--accent)]">{value}</p>
                <p className="text-sm text-[var(--foreground-secondary)] mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div>
            <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">
              Our Story
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--foreground)] mb-5 leading-snug">
              Born from a passion for technology
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[var(--foreground-secondary)] leading-relaxed">
              <p>
                Trey Connect was founded with one simple mission — to make
                quality technology accessible to everyone in Kenya. We saw a gap
                in the market: customers wanted genuine products, fair prices and
                honest advice. We built Trey Connect to fill that gap.
              </p>
              <p>
                Based in Nairobi, we serve customers across Kenya with a wide
                range of smartphones, laptops, computers, tablets and
                accessories. Whether you are an individual upgrading your phone
                or a business outfitting an entire office, we have got you
                covered.
              </p>
              <p>
                We partner directly with leading brands and authorised
                distributors to ensure every device you buy from us is 100%
                genuine, with full warranty and after-sale support you can
                count on.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-colors"
              >
                Shop Now
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-[var(--border)] hover:bg-[var(--background-tertiary)] text-[var(--foreground)] font-semibold text-sm transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Image / Logo placeholder */}
          <div className="relative flex items-center justify-center">
            <div className="w-full max-w-md aspect-square rounded-3xl bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex flex-col items-center justify-center gap-4 p-10">
              {/* Swap this for a real store photo later */}
              <Image
                src="/Logo.png"
                alt="Trey Connect"
                width={120}
                height={120}
                className="object-contain"
              />
              <p className="text-[var(--accent)] font-black text-2xl tracking-tight text-center">
                TREY <span className="text-[var(--foreground)]">CONNECT</span>
              </p>
              <p className="text-[var(--foreground-secondary)] text-sm text-center">
                Connect · Buy · Upgrade
              </p>
              {/* Replace the whole div above with:
                  <Image src="/store-photo.jpg" alt="Our Store" fill className="object-cover rounded-3xl" />
                  when you have a real store photo
              */}
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Values ── */}
      <section className="bg-[var(--background-secondary)] border-y border-[var(--border)] py-20 px-4">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">
              Why Choose Us
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[var(--foreground)]">
              What sets us apart
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 hover:border-[var(--accent)] hover:shadow-md transition-all group"
              >
                <div className="p-3 rounded-xl bg-[var(--accent)]/10 group-hover:bg-[var(--accent)] w-fit mb-4 transition-colors">
                  <Icon className="h-6 w-6 text-[var(--accent)] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-[var(--foreground)] mb-2">{title}</h3>
                <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brands We Carry ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10">
          <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">
            Our Brands
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--foreground)]">
            Top brands, all in one place
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {brands.map((brand) => (
            <span
              key={brand}
              className="px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-sm font-semibold text-[var(--foreground-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-[var(--accent)] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
            Ready to Connect, Buy & Upgrade?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base mb-8">
            Visit us in Nairobi or reach out online — we are always ready to help
            you find the perfect device.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-white text-[var(--accent)] font-bold text-sm hover:bg-blue-50 transition-colors"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-white/40 text-white font-bold text-sm hover:bg-white/10 transition-colors"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}