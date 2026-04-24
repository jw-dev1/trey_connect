import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import ProductCard, { ProductCardProduct } from "@/components/productscard";

type Category = {
  id: string;
  name: string;
  slug: string;
};

async function getCategoriesWithPreviewProducts() {
  const supabase = createSupabaseServerClient();

  const categoriesRes = await supabase
    .from("categories")
    .select("id,name,slug")
    .order("name", { ascending: true });

  if (categoriesRes.error) throw categoriesRes.error;

  const categories = (categoriesRes.data ?? []) as Category[];

  // For each category, fetch a small preview set
  const previews = await Promise.all(
    categories.map(async (cat) => {
      const productsRes = await supabase
        .from("products")
        .select("id,name,slug,price,compare_at_price,currency,thumbnail_path,stock,is_on_sale,is_new_arrival")
        .eq("category_id", cat.id)
        .order("created_at", { ascending: false })
        .limit(8);

      if (productsRes.error) throw productsRes.error;

      return {
        category: cat,
        products: (productsRes.data ?? []) as ProductCardProduct[],
      };
    })
  );

  return previews;
}

function CategorySection({
  title,
  slug,
  products,
}: {
  title: string;
  slug: string;
  products: ProductCardProduct[];
}) {
  return (
    <section className="py-10">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-[var(--foreground)]">{title}</h2>
          <p className="text-sm text-[var(--foreground-secondary)] mt-1">
            Browse our {title.toLowerCase()}.
          </p>
        </div>

        <Link
          href={`/products/${slug}`}
          className="text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          View all
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 text-sm text-[var(--foreground-secondary)]">
          No products in this category yet.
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

export default async function ProductsLandingPage() {
  const previews = await getCategoriesWithPreviewProducts();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">
            Products
          </h1>
          <p className="text-sm text-[var(--foreground-secondary)] mt-2 max-w-2xl">
            Shop by category. Tap “View all” to explore more items in each section.
          </p>
        </div>

        {previews.map(({ category, products }) => (
          <CategorySection
            key={category.id}
            title={category.name}
            slug={category.slug}
            products={products}
          />
        ))}
      </div>
    </div>
  );
}