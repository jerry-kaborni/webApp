import Link from "next/link";
import { cn } from "@/lib/utils";
import { ShoppingCart } from "lucide-react";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("min-h-screen flex flex-col")}> 
      <header className="border-b bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href="/" className="font-semibold text-lg">
            Stationery Shop
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/catalog" className="text-sm hover:underline">Catalog</Link>
            <Link href="/cart" className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">
              <ShoppingCart className="h-4 w-4" /> Cart
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
      </main>
      <footer className="border-t text-center text-sm text-gray-500 py-6">© {new Date().getFullYear()} Stationery Shop</footer>
    </div>
  );
}