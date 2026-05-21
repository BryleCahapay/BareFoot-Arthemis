"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const allProducts = [
  { id: 1, name: "Premium Dog Food 5kg", category: "Dog Food", price: 850, image: "🐕", badge: "Best Seller", desc: "High-quality premium dog food made with real meat and vegetables. Perfect for all breeds.", stock: 42, reviews: 128, rating: 4.8 },
  { id: 2, name: "Cat Litter 5L", category: "Cat Supplies", price: 320, image: "🐈", badge: "", desc: "Super absorbent clumping cat litter. Controls odor and keeps your home fresh.", stock: 3, reviews: 89, rating: 4.5 },
  { id: 3, name: "Pet Shampoo 500ml", category: "Grooming", price: 280, image: "🧴", badge: "Sale", desc: "Gentle hypoallergenic shampoo for dogs and cats. Leaves coat soft and shiny.", stock: 28, reviews: 215, rating: 4.7 },
  { id: 4, name: "Chew Toy Bone", category: "Toys", price: 180, image: "🦴", badge: "New", desc: "Durable non-toxic chew toy that promotes dental health. Hours of fun!", stock: 0, reviews: 56, rating: 4.3 },
  { id: 5, name: "Bird Cage Large", category: "Bird Supplies", price: 2500, image: "🦜", badge: "", desc: "Spacious bird cage with removable tray. Suitable for parrots and cockatiels.", stock: 12, reviews: 34, rating: 4.6 },
  { id: 6, name: "Fish Flakes 250g", category: "Fish Supplies", price: 150, image: "🐟", badge: "", desc: "Nutritious fish flakes for tropical fish. Enriched with vitamins and minerals.", stock: 55, reviews: 72, rating: 4.4 },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-5xl">🔍</p>
        <p className="mt-4 text-xl font-semibold text-slate-300">Product not found</p>
        <Link href="/products" className="mt-4 inline-block text-sm text-amber-400 hover:text-amber-300">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/products" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-300 transition">
        ← Back to Products
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="flex h-80 items-center justify-center rounded-3xl border border-slate-700/30 bg-slate-800/40 backdrop-blur-xl sm:h-96">
          <span className="text-8xl sm:text-9xl">{product.image}</span>
        </div>

        {/* Details */}
        <div>
          {product.badge && (
            <span className="rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-3 py-1 text-[10px] font-bold text-white shadow-lg">
              {product.badge}
            </span>
          )}
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{product.name}</h1>
          <p className="mt-1 text-sm text-slate-500">{product.category}</p>
          <p className="mt-4 text-3xl font-bold text-amber-400">₱{product.price.toLocaleString()}</p>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className="text-amber-400">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span className="text-slate-500">({product.reviews} reviews)</span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-400">{product.desc}</p>

          <div className="mt-6 flex items-center gap-2">
            <span className={`text-sm font-medium ${product.stock > 0 ? "text-emerald-400" : "text-red-400"}`}>
              {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : "✕ Out of Stock"}
            </span>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              disabled={product.stock === 0}
              className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            <button className="rounded-xl border border-slate-600/30 bg-slate-800/40 px-4 py-3 text-lg text-slate-400 backdrop-blur-sm transition hover:border-red-400/40 hover:text-red-400">
              ♡
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
