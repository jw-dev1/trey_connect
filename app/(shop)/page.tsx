import Image from "next/image";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  currency: string;

  // Supabase Storage path inside bucket "product-images"
  // Example: "products/smartphones/iphone-17-pro.png"
  thumbnail_path: string | null;

  is_featured: boolean;
  is_on_sale: boolean;
  is_new_arrival: boolean;
  stock: number;
  created_at: string;
};

function formatMoney(currency: string, value: number) {
  // Simple formatter (KES)
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function getSupabasePublicImageUrl(thumbnailPath: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const bucket = "product-images";

  if (!supabaseUrl) return null;

  const cleanPath = thumbnailPath.replace(/^\//, "");
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${cleanPath}`;
}

function ProductCard({ product }: { product: Product }) {
  const hasDiscount =
    product.compare_at_price !== null && product.compare_at_price > product.price;

  const imageUrl = product.thumbnail_path
    ? getSupabasePublicImageUrl(product.thumbnail_path)
    : null;

  return (
    <Link
      href={`/products/p/${product.slug}`}
      className="group block rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:shadow-md hover:border-[var(--accent)] transition-all"
    >
      <div className="relative aspect-[4/3] bg-[var(--background-tertiary)]">
        {imageUrl ? (
          <Image src={imageUrl} alt={product.name} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Image src="/Logo.png" alt="Trey Connect" width={64} height={64} />
          </div>
        )}

        <div className="absolute top-3 left-3 flex gap-2">
          {product.is_new_arrival && (
            <span className="px-2 py-1 rounded-full text-[11px] font-bold bg-white/90 text-[var(--accent)]">
              New
            </span>
          )}
          {product.is_on_sale && (
            <span className="px-2 py-1 rounded-full text-[11px] font-bold bg-[var(--accent)] text-white">
              Deal
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm font-bold text-[var(--foreground)] line-clamp-1">
          {product.name}
        </p>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-sm font-black text-[var(--foreground)]">
            {formatMoney(product.currency, product.price)}
          </p>
          {hasDiscount && (
            <p className="text-xs text-[var(--foreground-muted)] line-through">
              {formatMoney(product.currency, product.compare_at_price!)}
            </p>
          )}
        </div>

        <p className="text-xs text-[var(--foreground-muted)] mt-2">
          {product.stock > 0 ? "Available in stock" : "Out of stock"}
        </p>

        <div className="mt-4 h-10 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center text-sm font-semibold opacity-90 group-hover:opacity-100 transition-opacity">
          View Product
        </div>
      </div>
    </Link>
  );
}

async function getHomeProducts() {
  const supabase = createSupabaseServerClient();

  const [featuredRes, dealsRes, newRes] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .eq("is_featured", true)
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("products")
      .select("*")
      .eq("is_on_sale", true)
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("products")
      .select("*")
      .eq("is_new_arrival", true)
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  if (featuredRes.error) throw featuredRes.error;
  if (dealsRes.error) throw dealsRes.error;
  if (newRes.error) throw newRes.error;

  return {
    featured: (featuredRes.data ?? []) as Product[],
    deals: (dealsRes.data ?? []) as Product[],
    newArrivals: (newRes.data ?? []) as Product[],
  };
}

function Section({
  title,
  subtitle,
  href,
  products,
}: {
  title: string;
  subtitle: string;
  href: string;
  products: Product[];
}) {
  return (
    <section className="py-12">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-[var(--foreground)]">
            {title}
          </h2>
          <p className="text-sm text-[var(--foreground-secondary)] mt-1">
            {subtitle}
          </p>
        </div>
        <Link
          href={href}
          className="text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          View all
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm text-[var(--foreground-secondary)]">
          No items yet. Add products in Supabase → Table Editor → products.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

export default async function HomePage() {
  const { featured, deals, newArrivals } = await getHomeProducts();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-[var(--accent)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-blue-100 text-sm font-semibold uppercase tracking-widest">
                Trey Connect
              </p>
              <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight mt-3">
                Connect · Buy · Upgrade
              </h1>
              <p className="text-blue-100 text-base sm:text-lg mt-4 max-w-xl">
                Dealers in all electronic gadgets — Smartphones, Laptops, Computers and more.
                Shop trusted devices at fair prices in Nairobi, Kenya.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-white text-[var(--accent)] font-bold text-sm hover:bg-blue-50 transition-colors"
                >
                  Browse Products
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-xl border border-white/40 text-white font-bold text-sm hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="bg-white/10 border border-white/15 rounded-3xl p-10 w-full max-w-md">
                <div className="flex items-center gap-3">
                  <Image src="/Logo.png" alt="Trey Connect" width={56} height={56} />
                  <div>
                    <p className="text-white font-black text-xl tracking-tight">
                      TREY <span className="text-blue-100">CONNECT</span>
                    </p>
                    <p className="text-blue-100 text-sm">Nairobi, Kenya</p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-white/90 text-sm">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-blue-100 font-semibold uppercase tracking-wider">
                      Call
                    </p>
                    <p className="font-bold mt-1">+254 110 698 857</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-blue-100 font-semibold uppercase tracking-wider">
                      Email
                    </p>
                    <p className="font-bold mt-1">connect.trey@gmail.com</p>
                  </div>
                </div>
                <p className="text-blue-100 text-xs mt-5">
                  Add real product images later using Supabase Storage (we’ll do that next).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Section
          title="Featured Products"
          subtitle="Hand-picked devices we recommend."
          href="/products"
          products={featured}
        />
        <Section
          title="Deals"
          subtitle="Best discounts available right now."
          href="/deals"
          products={deals}
        />
        <Section
          title="New Arrivals"
          subtitle="Fresh stock added recently."
          href="/products?sort=new"
          products={newArrivals}
        />
      </div>
    </div>
  );
}