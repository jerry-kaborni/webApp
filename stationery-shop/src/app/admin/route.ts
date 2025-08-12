import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST() {
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.cartItem.deleteMany({});
  await prisma.cart.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  const categories = await prisma.$transaction([
    prisma.category.create({ data: { name: "Pens", slug: "pens" } }),
    prisma.category.create({ data: { name: "Notebooks", slug: "notebooks" } }),
    prisma.category.create({ data: { name: "Art Supplies", slug: "art" } }),
  ]);

  await prisma.product.createMany({
    data: [
      { name: "Fountain Pen", slug: "fountain-pen", description: "Smooth writing fountain pen.", priceCents: 1999, imageUrl: "", stock: 10, categoryId: categories[0].id },
      { name: "Gel Pen Set", slug: "gel-pen-set", description: "Colorful gel pens.", priceCents: 1299, imageUrl: "", stock: 25, categoryId: categories[0].id },
      { name: "Hardcover Notebook", slug: "hardcover-notebook", description: "200 pages, dot grid.", priceCents: 1599, imageUrl: "", stock: 15, categoryId: categories[1].id },
      { name: "Watercolor Set", slug: "watercolor-set", description: "24-color watercolor kit.", priceCents: 2499, imageUrl: "", stock: 12, categoryId: categories[2].id },
    ],
  });

  return NextResponse.json({ ok: true });
}