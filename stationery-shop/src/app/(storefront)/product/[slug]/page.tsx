import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { formatCurrencyFromCents } from "@/lib/utils";
import { revalidatePath } from "next/cache";

async function addToCartAction(formData: FormData) {
  "use server";
  const productId = String(formData.get("productId"));
  // For demo: a single open cart per session-less user. In production, tie to user/session.
  const cart = await prisma.cart.upsert({
    where: { id: "demo-cart" },
    create: { id: "demo-cart", status: "OPEN" },
    update: {}
  });

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return;

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId: product.id } },
    update: { quantity: { increment: 1 } },
    create: { cartId: cart.id, productId: product.id, quantity: 1, unitPriceCents: product.priceCents }
  });

  revalidatePath("/cart");
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });
  if (!product) return notFound();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="aspect-[4/3] w-full rounded bg-gray-100 overflow-hidden">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : null}
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="text-gray-600">{formatCurrencyFromCents(product.priceCents)}</div>
        <p className="text-sm leading-6 text-gray-700 whitespace-pre-wrap">{product.description}</p>
        <form action={addToCartAction} className="pt-4">
          <input type="hidden" name="productId" value={product.id} />
          <button type="submit" className="inline-flex items-center rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-50" disabled={product.stock <= 0}>
            {product.stock > 0 ? "Add to cart" : "Out of stock"}
          </button>
        </form>
      </div>
    </div>
  );
}