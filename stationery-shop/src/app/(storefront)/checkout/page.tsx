import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";

async function placeOrder(formData: FormData) {
  "use server";
  const name = String(formData.get("name") || "");
  const email = String(formData.get("email") || "");
  const address1 = String(formData.get("address1") || "");
  const city = String(formData.get("city") || "");
  const postalCode = String(formData.get("postalCode") || "");
  const country = String(formData.get("country") || "");

  const cart = await prisma.cart.findUnique({
    where: { id: "demo-cart" },
    include: { items: true },
  });
  if (!cart || cart.items.length === 0) {
    redirect("/cart");
  }

  const total = cart.items.reduce((acc, it) => acc + it.unitPriceCents * it.quantity, 0);

  const order = await prisma.order.create({
    data: {
      cartId: cart.id,
      email,
      customerName: name,
      addressLine1: address1,
      city,
      postalCode,
      country,
      totalCents: total,
      items: {
        create: cart.items.map((it) => ({
          productId: it.productId,
          productName: "",
          quantity: it.quantity,
          unitPriceCents: it.unitPriceCents,
        })),
      },
    },
  });

  await prisma.cart.update({
    where: { id: cart.id },
    data: { status: "ORDERED" },
  });

  redirect(`/order/${order.id}`);
}

export default function CheckoutPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-6">Checkout</h1>
      <form action={placeOrder} className="grid gap-4">
        <input name="name" placeholder="Full name" className="border rounded px-3 py-2" required />
        <input name="email" type="email" placeholder="Email" className="border rounded px-3 py-2" required />
        <input name="address1" placeholder="Address line 1" className="border rounded px-3 py-2" required />
        <div className="grid grid-cols-2 gap-3">
          <input name="city" placeholder="City" className="border rounded px-3 py-2" required />
          <input name="postalCode" placeholder="Postal code" className="border rounded px-3 py-2" required />
        </div>
        <input name="country" placeholder="Country" className="border rounded px-3 py-2" required />
        <button type="submit" className="inline-flex items-center rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800">Place order</button>
      </form>
    </div>
  );
}