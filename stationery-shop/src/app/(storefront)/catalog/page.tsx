import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatCurrencyFromCents } from "@/lib/utils";

export const revalidate = 60;

export default async function CatalogPage() {
  const [categories, products] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div className="grid gap-8" >
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-2xl font-semibold">Catalog</h1>
        <p className="text-sm text-gray-500">{products.length} products</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link key={c.id} href={`/catalog/${c.slug}`} className="text-sm rounded-full border px-3 py-1.5 hover:bg-gray-50">
            {c.name}
          </Link>
        ))}
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <li key={p.id} className="rounded-lg border">
            <Link href={`/product/${p.slug}`} className="block p-4">
              <div className="aspect-[4/3] w-full rounded bg-gray-100 mb-3 overflow-hidden">
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div className="font-medium">{p.name}</div>
              <div className="text-sm text-gray-600">{formatCurrencyFromCents(p.priceCents)}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}