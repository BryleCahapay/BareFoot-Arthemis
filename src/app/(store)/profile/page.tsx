"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [avatar, setAvatar] = useState("");
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (!token || !userData) {
      router.push("/");
      return;
    }
    const u = JSON.parse(userData);
    setUser(u);
    setForm({ name: u.name, email: u.email, phone: u.phone || "+63 912 345 6789", address: u.address || "123 Main St, Manila, Philippines" });
    const saved = localStorage.getItem("profile_avatar");
    if (saved) setAvatar(saved);
  }, [router]);

  function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setAvatar(dataUrl);
      localStorage.setItem("profile_avatar", dataUrl);
    };
    reader.readAsDataURL(file);
  }

  function saveProfile() {
    const updated = { ...(user || {}), ...form };
    localStorage.setItem("user", JSON.stringify(updated));
    setUser(updated as any);
    localStorage.setItem("profile_name", form.name);
    localStorage.setItem("profile_email", form.email);
    localStorage.setItem("profile_phone", form.phone);
    localStorage.setItem("profile_address", form.address);
    setEditing(false);
  }

  if (!user) return null;

  const recentOrders = [
    { id: "#2841", date: "Mar 18, 2026", total: 1830, status: "Delivered" },
    { id: "#2839", date: "Mar 15, 2026", total: 950, status: "Shipped" },
    { id: "#2835", date: "Mar 10, 2026", total: 2500, status: "Delivered" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">My Account</h1>
      <p className="mt-1 text-sm text-slate-400">Manage your profile and view your orders.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
          <div className="flex flex-col items-center text-center">
            <button onClick={() => fileRef.current?.click()} className="group relative">
              {avatar ? (
                <img src={avatar} alt="avatar" className="h-20 w-20 rounded-full object-cover shadow-xl shadow-amber-500/20 ring-2 ring-amber-500/30" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-2xl font-bold text-white shadow-xl shadow-amber-500/20">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition group-hover:opacity-100">
                <span className="text-xs font-medium text-white">Change</span>
              </div>
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />

            {editing ? (
              <div className="mt-4 w-full space-y-3">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2 text-sm text-white text-center outline-none focus:border-amber-400/60"
                  placeholder="Full Name"
                />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2 text-sm text-white text-center outline-none focus:border-amber-400/60"
                  placeholder="Email"
                />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2 text-sm text-white text-center outline-none focus:border-amber-400/60"
                  placeholder="Phone"
                />
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-2 text-sm text-white text-center outline-none focus:border-amber-400/60"
                  placeholder="Address"
                />
                <div className="flex gap-2">
                  <button onClick={saveProfile} className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-amber-500/30 transition hover:from-amber-600 hover:to-amber-700">
                    Save
                  </button>
                  <button onClick={() => setEditing(false)} className="rounded-xl border border-slate-600/30 px-4 py-2 text-xs text-slate-400 transition hover:border-slate-500/40 hover:text-slate-200">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="mt-4 text-lg font-bold text-white">{user.name}</h2>
                <p className="text-sm text-slate-400">{user.email}</p>
                <p className="mt-1 text-xs text-slate-500">Member since March 2026</p>
                <button onClick={() => setEditing(true)} className="mt-4 w-full rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-400 transition hover:bg-amber-500/20">
                  Edit Profile
                </button>
              </>
            )}
          </div>
          <div className="mt-6 space-y-3">
            {[
              { label: "Orders", value: "12" },
              { label: "Wishlist", value: "8 items" },
              { label: "Reviews", value: "5" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center justify-between rounded-xl bg-slate-800/20 px-4 py-2.5">
                <span className="text-xs text-slate-500">{stat.label}</span>
                <span className="text-sm font-medium text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Recent Orders</h2>
            <div className="mt-4 space-y-2">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-xl border border-slate-700/20 bg-slate-800/20 px-5 py-3.5 transition hover:bg-slate-700/20">
                  <div>
                    <p className="text-sm font-medium text-white">{order.id}</p>
                    <p className="text-xs text-slate-500">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">₱{order.total.toLocaleString()}</p>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${order.status === "Delivered" ? "text-emerald-400" : "text-amber-400"}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Account Settings</h2>
            <div className="mt-4 space-y-3">
              {[
                { label: "Full Name", value: form.name, key: "name" },
                { label: "Email Address", value: form.email, key: "email" },
                { label: "Phone Number", value: form.phone, key: "phone" },
                { label: "Shipping Address", value: form.address, key: "address" },
              ].map((field) => (
                <div key={field.key} className="flex items-center justify-between rounded-xl border border-slate-700/20 bg-slate-800/20 px-4 py-3">
                  <div>
                    <p className="text-xs text-slate-500">{field.label}</p>
                    <p className="mt-0.5 text-sm font-medium text-white">{field.value}</p>
                  </div>
                  <button onClick={() => setEditing(true)} className="text-xs text-amber-400 transition hover:text-amber-300">Change</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
