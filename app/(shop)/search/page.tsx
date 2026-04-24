import { createSupabaseServerClient } from "@/lib/supabase/server";
import ProductCard, { ProductCardProduct } from "@/components/productscard";

async function searchProducts(query: string) {
  if (!query.trim()) return [];

  const supabase = createSupabaseServerClient();

  const searchRes = await supabase
    .from("products")
    .select(
      "id,name,slug,price,compare_at_price,currency,thumbnail_path,stock,is_on_sale,is_new_arrival"
    )
    .or(
      `name.ilike.%${query}%,description.ilike.%${query}%`
    )
    .order("created_at", { ascending: false });

  if (searchRes.error) throw searchRes.error;

  return (searchRes.data ?? []) as ProductCardProduct[];
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  const products = query ? await searchProducts(query) : [];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">
            Search Results
          </h1>
          <p className="text-sm text-[var(--foreground-secondary)] mt-2">
            {query ? (
              <>
                Results for <span className="font-semibold">&quot;{query}&quot;</span>
              </>
            ) : (
              "Enter a search term to find products."
            )}
          </p>
        </div>

        {!query ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm text-[var(--foreground-secondary)]">
            Use the search bar to find products by name or description.
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm text-[var(--foreground-secondary)]">
            No products found for &quot;{query}&quot;. Try different keywords.
          </div>
        ) : (
          <>
            <p className="text-sm text-[var(--foreground-secondary)] mb-6">
              Found {products.length} {products.length === 1 ? "product" : "products"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}