import Image from "next/image";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type ProductDetails = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  currency: string;
  thumbnail_path: string | null;
  stock: number;
  is_on_sale: boolean;
  is_new_arrival: boolean;
  created_at: string;
};

function formatMoney(currency: string, value: number) {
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

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = createSupabaseServerClient();

  const productRes = await supabase
    .from("products")
    .select("id,name,slug,description,price,compare_at_price,currency,thumbnail_path,stock,is_on_sale,is_new_arrival,created_at")
    .eq("slug", slug)
    .single();

  if (productRes.error || !productRes.data) return notFound();

  const product = productRes.data as ProductDetails;

  const imageUrl = product.thumbnail_path
    ? getSupabasePublicImageUrl(product.thumbnail_path)
    : null;

  const hasDiscount =
    product.compare_at_price !== null && product.compare_at_price > product.price;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
            <div className="relative aspect-square bg-[var(--background-tertiary)]">
              {imageUrl ? (
                <Image src={imageUrl} alt={product.name} fill className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image src="/Logo.png" alt="Trey Connect" width={80} height={80} />
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex gap-2 mb-3">
              {product.is_new_arrival && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-[var(--accent)] border border-[var(--border)]">
                  New
                </span>
              )}
              {product.is_on_sale && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--accent)] text-white">
                  Deal
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mt-4">
              <p className="text-xl font-black text-[var(--foreground)]">
                {formatMoney(product.currency, product.price)}
              </p>
              {hasDiscount && (
                <p className="text-sm text-[var(--foreground-muted)] line-through">
                  {formatMoney(product.currency, product.compare_at_price!)}
                </p>
              )}
            </div>

            <p className="text-sm text-[var(--foreground-secondary)] mt-4 leading-relaxed">
              {product.description ?? "No description yet."}
            </p>

            <p className="text-sm text-[var(--foreground-muted)] mt-5">
              {product.stock > 0 ? "Available in stock" : "Out of stock"}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="tel:+254110698857"
                className="h-12 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center text-sm font-bold"
              >
                Call to Order
              </a>
              <a
                href="mailto:connect.trey@gmail.com"
                className="h-12 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] flex items-center justify-center text-sm font-bold"
              >
                Email Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}