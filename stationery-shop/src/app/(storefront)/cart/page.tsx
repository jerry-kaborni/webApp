import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatCurrencyFromCents } from "@/lib/utils";

export const revalidate = 0;

export default async function CartPage() {
  const cart = await prisma.cart.findUnique({
    where: { id: "demo-cart" },
    include: { items: { include: { product: true } } },
  });

  const subtotal = cart?.items.reduce((acc, it) => acc + it.unitPriceCents * it.quantity, 0) ?? 0;

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Your Cart</h1>
      {!cart || cart.items.length === 0 ? (
        <p>Your cart is empty. <Link className="underline" href="/catalog">Browse products</Link>.</p>
      ) : (
        <>
          <ul className="divide-y rounded-md border">
            {cart.items.map((it) => (
              <li key={it.id} className="p-4 grid grid-cols-5 gap-4 items-center">
                <div className="col-span-3">
                  <div className="font-medium">{it.product.name}</div>
                  <div className="text-sm text-gray-500">Qty: {it.quantity}</div>
                </div>
                <div className="text-right col-span-2">
                  {formatCurrencyFromCents(it.unitPriceCents * it.quantity)}
                </div>
              </li>
            ))}
          </ul>
          <div className="text-right text-lg">Subtotal: <span className="font-medium">{formatCurrencyFromCents(subtotal)}</span></div>
          <div className="text-right">
            <Link href="/checkout" className="inline-flex items-center rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800">Checkout</Link>
          </div>
        </>
      )}
    </div>
  );
}