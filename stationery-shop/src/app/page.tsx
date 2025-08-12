import Image from "next/image";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl text-center py-16">
      <h1 className="text-3xl font-semibold">Welcome to Stationery Shop</h1>
      <p className="mt-3 text-gray-600">Premium pens, notebooks, art supplies, and office essentials.</p>
      <div className="mt-8">
        <a href="/catalog" className="inline-flex items-center rounded-md bg-black px-4 py-2 text-white hover:bg-gray-800">Browse Catalog</a>
      </div>
    </div>
  );
}
