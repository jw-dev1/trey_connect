import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import ProductCard, { ProductCardProduct } from "@/components/productscard";

type Brand = {
  id: string;
  name: string;
  slug: string;
};

async function getBrandsWithPreviewProducts() {
  const supabase = createSupabaseServerClient();

  const brandsRes = await supabase
    .from("brands")
    .select("id,name,slug")
    .order("name", { ascending: true });

  if (brandsRes.error) throw brandsRes.error;

  const brands = (brandsRes.data ?? []) as Brand[];

  const previews = await Promise.all(
    brands.map(async (brand) => {
      const productsRes = await supabase
        .from("products")
        .select(
          "id,name,slug,price,compare_at_price,currency,thumbnail_path,stock,is_on_sale,is_new_arrival"
        )
        .eq("brand_id", brand.id)
        .order("created_at", { ascending: false })
        .limit(4);

      if (productsRes.error) throw productsRes.error;

      return {
        brand,
        products: (productsRes.data ?? []) as ProductCardProduct[],
      };
    })
  );

  return previews;
}

function BrandSection({
  brand,
  products,
}: {
  brand: Brand;
  products: ProductCardProduct[];
}) {
  return (
    <section className="py-10">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-[var(--foreground)]">
            {brand.name}
          </h2>
          <p className="text-sm text-[var(--foreground-secondary)] mt-1">
            Latest items from {brand.name}.
          </p>
        </div>

        <Link
          href={`/brands/${brand.slug}`}
          className="text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          See more
        </Link>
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
    </section>
  );
}

export default async function BrandsLandingPage() {
  const previews = await getBrandsWithPreviewProducts();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">
            Brands
          </h1>
          <p className="text-sm text-[var(--foreground-secondary)] mt-2 max-w-2xl">
            Shop by brand. Tap “See more” to view the full collection from each
            manufacturer.
          </p>
        </div>

        {previews.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm text-[var(--foreground-secondary)]">
            No brands yet. Add brands in Supabase → Table Editor → brands.
          </div>
        ) : (
          previews.map(({ brand, products }) => (
            <BrandSection key={brand.id} brand={brand} products={products} />
          ))
        )}
      </div>
    </div>
  );
}