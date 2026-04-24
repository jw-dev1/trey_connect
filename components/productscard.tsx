import Image from "next/image";
import Link from "next/link";

export type ProductCardProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  compare_at_price: number | null;
  currency: string;
  thumbnail_path: string | null;
  stock: number;
  is_on_sale: boolean;
  is_new_arrival: boolean;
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

export default function ProductCard({ product }: { product: ProductCardProduct }) {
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