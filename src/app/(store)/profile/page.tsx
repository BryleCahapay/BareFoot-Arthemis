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
      <h1 className="text-2xl font-bold text-[#3d3229] sm:text-3xl">My Account</h1>
      <p className="mt-1 text-sm text-[#6b5a4a]">Manage your profile and view your orders.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="rounded-lg border border-[#e0d5c8] bg-white p-6">
          <div className="flex flex-col items-center text-center">
            <button onClick={() => fileRef.current?.click()} className="group relative">
              {avatar ? (
                <img src={avatar} alt="avatar" className="h-20 w-20 rounded-full object-cover ring-2 ring-[#8B7355]/30" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#8B7355] text-2xl font-bold text-white ring-2 ring-[#8B7355]/30">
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
                  className="w-full rounded-lg border border-[#e0d5c8] bg-[#f5f0eb] px-4 py-2 text-sm text-[#3d3229] text-center outline-none focus:border-[#8B7355]/50"
                  placeholder="Full Name"
                />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-[#e0d5c8] bg-[#f5f0eb] px-4 py-2 text-sm text-[#3d3229] text-center outline-none focus:border-[#8B7355]/50"
                  placeholder="Email"
                />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-[#e0d5c8] bg-[#f5f0eb] px-4 py-2 text-sm text-[#3d3229] text-center outline-none focus:border-[#8B7355]/50"
                  placeholder="Phone"
                />
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-lg border border-[#e0d5c8] bg-[#f5f0eb] px-4 py-2 text-sm text-[#3d3229] text-center outline-none focus:border-[#8B7355]/50"
                  placeholder="Address"
                />
                <div className="flex gap-2">
                  <button onClick={saveProfile} className="flex-1 rounded-lg bg-[#8B7355] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#7a644a]">
                    Save
                  </button>
                  <button onClick={() => setEditing(false)} className="rounded-lg border border-[#e0d5c8] px-4 py-2 text-xs text-[#6b5a4a] transition hover:border-[#8B7355]/50 hover:text-[#8B7355]">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="mt-4 text-lg font-bold text-[#3d3229]">{user.name}</h2>
                <p className="text-sm text-[#6b5a4a]">{user.email}</p>
                <p className="mt-1 text-xs text-[#8B7355]/70">Member since March 2026</p>
                <button onClick={() => setEditing(true)} className="mt-4 w-full rounded-lg border border-[#e0d5c8] px-4 py-2.5 text-xs font-semibold text-[#6b5a4a] transition hover:bg-[#ede6dc] hover:text-[#3d3229]">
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
              <div key={stat.label} className="flex items-center justify-between rounded-lg bg-[#f5f0eb] px-4 py-2.5">
                <span className="text-xs text-[#8B7355]/70">{stat.label}</span>
                <span className="text-sm font-medium text-[#3d3229]">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-lg border border-[#e0d5c8] bg-white p-6">
            <h2 className="text-lg font-semibold text-[#3d3229]">Recent Orders</h2>
            <div className="mt-4 space-y-2">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-lg border border-[#e0d5c8] bg-[#f5f0eb]/50 px-5 py-3.5 transition hover:bg-[#ede6dc]">
                  <div>
                    <p className="text-sm font-medium text-[#3d3229]">{order.id}</p>
                    <p className="text-xs text-[#8B7355]/70">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-[#8B7355]">₱{order.total.toLocaleString()}</p>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b5a4a]">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#e0d5c8] bg-white p-6">
            <h2 className="text-lg font-semibold text-[#3d3229]">Account Settings</h2>
            <div className="mt-4 space-y-3">
              {[
                { label: "Full Name", value: form.name, key: "name" },
                { label: "Email Address", value: form.email, key: "email" },
                { label: "Phone Number", value: form.phone, key: "phone" },
                { label: "Shipping Address", value: form.address, key: "address" },
              ].map((field) => (
                <div key={field.key} className="flex items-center justify-between rounded-lg border border-[#e0d5c8] bg-[#f5f0eb]/50 px-4 py-3">
                  <div>
                    <p className="text-xs text-[#8B7355]/70">{field.label}</p>
                    <p className="mt-0.5 text-sm font-medium text-[#3d3229]">{field.value}</p>
                  </div>
                  <button onClick={() => setEditing(true)} className="text-xs text-[#6b5a4a] transition hover:text-[#8B7355]">Change</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
