"use client";

import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Premium Dog Food", category: "Food", price: 850, stock: 42, status: "Active" },
  { id: 2, name: "Cat Litter 5L", category: "Supplies", price: 320, stock: 3, status: "Low Stock" },
  { id: 3, name: "Pet Shampoo 500ml", category: "Grooming", price: 280, stock: 28, status: "Active" },
  { id: 4, name: "Chew Toy Bone", category: "Toys", price: 180, stock: 0, status: "Out of Stock" },
  { id: 5, name: "Bird Cage Large", category: "Housing", price: 2500, stock: 12, status: "Active" },
  { id: 6, name: "Fish Flakes 250g", category: "Food", price: 150, stock: 55, status: "Active" },
];

type ViewMode = "grid" | "table";

export default function ProductsPage() {
  const [view, setView] = useState<ViewMode>("grid");
  const [search, setSearch] = useState("");

  const filtered = initialProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Products</h1>
          <p className="mt-1 text-sm text-slate-400">Manage your product inventory.</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700">
          <span className="text-lg leading-none">+</span>
          Add New Product
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-xl border border-slate-700/30 bg-slate-800/40 px-4 py-2.5 backdrop-blur-sm sm:w-80">
          <svg className="h-4 w-4 shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent text-sm text-slate-300 outline-none placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setView("grid")}
            className={`rounded-lg border p-2 text-sm transition ${
              view === "grid"
                ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                : "border-slate-700/30 text-slate-500 hover:text-slate-300"
            }`}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M1 2.5A1.5 1.5 0 012.5 1h3A1.5 1.5 0 017 2.5v3A1.5 1.5 0 015.5 7h-3A1.5 1.5 0 011 5.5v-3zM2.5 2a.5.5 0 00-.5.5v3a.5.5 0 00.5.5h3a.5.5 0 00.5-.5v-3a.5.5 0 00-.5-.5h-3zm6.5.5A1.5 1.5 0 0110.5 1h3A1.5 1.5 0 0115 2.5v3A1.5 1.5 0 0113.5 7h-3A1.5 1.5 0 019 5.5v-3zm1.5-.5a.5.5 0 00-.5.5v3a.5.5 0 00.5.5h3a.5.5 0 00.5-.5v-3a.5.5 0 00-.5-.5h-3zM1 10.5A1.5 1.5 0 012.5 9h3A1.5 1.5 0 017 10.5v3A1.5 1.5 0 015.5 15h-3A1.5 1.5 0 011 13.5v-3zm1.5-.5a.5.5 0 00-.5.5v3a.5.5 0 00.5.5h3a.5.5 0 00.5-.5v-3a.5.5 0 00-.5-.5h-3zm6.5.5A1.5 1.5 0 0110.5 9h3a1.5 1.5 0 011.5 1.5v3a1.5 1.5 0 01-1.5 1.5h-3A1.5 1.5 0 019 13.5v-3zm1.5-.5a.5.5 0 00-.5.5v3a.5.5 0 00.5.5h3a.5.5 0 00.5-.5v-3a.5.5 0 00-.5-.5h-3z" />
            </svg>
          </button>
          <button
            onClick={() => setView("table")}
            className={`rounded-lg border p-2 text-sm transition ${
              view === "table"
                ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                : "border-slate-700/30 text-slate-500 hover:text-slate-300"
            }`}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M0 2a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H2a2 2 0 01-2-2V2zm15 2h-4v3h4V4zm0 4h-4v3h4V8zm0 4h-4v3h3a1 1 0 001-1v-2zm-5 3v-3H6v3h4zm-5 0v-3H1v2a1 1 0 001 1h3zm-4-4h4V8H1v3zm0-4h4V4H1v3zm5-3v3h4V4H6zm4 4H6v3h4V8z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Grid view */}
      {view === "grid" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl border border-slate-700/30 bg-slate-800/40 p-5 backdrop-blur-xl transition hover:border-slate-600/40 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 text-lg font-bold text-amber-400">
                  {product.name.charAt(0)}
                </div>
                <div className="flex gap-1">
                  <button className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-700/30 hover:text-amber-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-700/30 hover:text-red-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{product.name}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{product.category}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-white">₱{product.price.toLocaleString()}</span>
                <span
                  className={`rounded-lg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    product.status === "Active"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : product.status === "Low Stock"
                      ? "bg-amber-500/10 text-amber-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {product.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">Stock: {product.stock}</p>
            </div>
          ))}
        </div>
      )}

      {/* Table view */}
      {view === "table" && (
        <div className="overflow-hidden rounded-2xl border border-slate-700/30 bg-slate-800/30 backdrop-blur-xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700/30">
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Product</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Category</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Price</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Stock</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Status</th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/20">
              {filtered.map((product) => (
                <tr key={product.id} className="transition hover:bg-slate-700/10">
                  <td className="px-5 py-4 font-medium text-white">{product.name}</td>
                  <td className="px-5 py-4 text-slate-400">{product.category}</td>
                  <td className="px-5 py-4 text-white">₱{product.price.toLocaleString()}</td>
                  <td className="px-5 py-4 text-slate-400">{product.stock}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-lg px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        product.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : product.status === "Low Stock"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="rounded-lg border border-slate-600/30 px-3 py-1 text-xs text-slate-400 transition hover:border-amber-500/40 hover:text-amber-400">
                        Edit
                      </button>
                      <button className="rounded-lg border border-slate-600/30 px-3 py-1 text-xs text-slate-400 transition hover:border-red-400/40 hover:text-red-400">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
