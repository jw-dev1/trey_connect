import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import ProductCard, { ProductCardProduct } from "@/components/productscard";

type Brand = {
  id: string;
  name: string;
  slug: string;
};

export default async function BrandPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: brandSlug } = await params;

  const supabase = createSupabaseServerClient();

  const brandRes = await supabase
    .from("brands")
    .select("id,name,slug")
    .eq("slug", brandSlug)
    .single();

  if (brandRes.error || !brandRes.data) return notFound();

  const brand = brandRes.data as Brand;

  const productsRes = await supabase
    .from("products")
    .select(
      "id,name,slug,price,compare_at_price,currency,thumbnail_path,stock,is_on_sale,is_new_arrival"
    )
    .eq("brand_id", brand.id)
    .order("created_at", { ascending: false });

  if (productsRes.error) throw productsRes.error;

  const products = (productsRes.data ?? []) as ProductCardProduct[];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">
            {brand.name}
          </h1>
          <p className="text-sm text-[var(--foreground-secondary)] mt-2">
            Showing all products from {brand.name}.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm text-[var(--foreground-secondary)]">
            No products under {brand.name} yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}