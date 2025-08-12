import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatCurrencyFromCents } from "@/lib/utils";

export default async function OrderConfirmationPage({ params }: { params: { id: string } }) {
  const order = await prisma.order.findUnique({ where: { id: params.id }, include: { items: true } });
  if (!order) return notFound();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Thanks for your order!</h1>
      <div className="text-sm text-gray-600">Order ID: {order.id}</div>
      <div>Total: {formatCurrencyFromCents(order.totalCents)}</div>
      <ul className="grid gap-2">
        {order.items.map((it) => (
          <li key={it.id} className="text-sm text-gray-700">
            {it.quantity} × {it.productName || it.productId} — {formatCurrencyFromCents(it.unitPriceCents)}
          </li>
        ))}
      </ul>
    </div>
  );
}