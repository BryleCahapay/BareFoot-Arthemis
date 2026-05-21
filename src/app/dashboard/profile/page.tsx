"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (!token || !userData) {
      router.push("/");
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  if (!user) return null;

  const activity = [
    { action: "Logged in", time: "Today, 2:30 PM" },
    { action: "Updated profile", time: "Yesterday, 10:15 AM" },
    { action: "Placed order #2841", time: "Mar 18, 2026" },
    { action: "Added new product", time: "Mar 16, 2026" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Profile</h1>
        <p className="mt-1 text-sm text-slate-400">Manage your account settings and activity.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left - User info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile card */}
          <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-2xl font-bold text-white shadow-xl shadow-amber-500/20">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-white">{user.name}</h2>
                <p className="text-sm text-slate-400">{user.email}</p>
                <p className="mt-1 text-xs text-slate-500">Member since March 2026</p>
                <button className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-400 transition hover:bg-amber-500/20">
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* Account settings */}
          <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-white">Account Settings</h2>
            <div className="mt-5 space-y-4">
              {[
                { label: "Full Name", value: user.name },
                { label: "Email Address", value: user.email },
                { label: "Phone Number", value: "+63 912 345 6789" },
                { label: "Store Name", value: "Barefoot Arthemis" },
              ].map((field) => (
                <div
                  key={field.label}
                  className="flex items-center justify-between rounded-xl border border-slate-700/20 bg-slate-800/20 px-4 py-3"
                >
                  <div>
                    <p className="text-xs text-slate-500">{field.label}</p>
                    <p className="mt-0.5 text-sm font-medium text-white">{field.value}</p>
                  </div>
                  <button className="text-xs text-amber-400 transition hover:text-amber-300">Change</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right - Activity */}
        <div className="rounded-2xl border border-slate-700/30 bg-slate-800/40 p-6 backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-white">Activity History</h2>
          <div className="mt-5 space-y-1">
            {activity.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl px-4 py-3 transition hover:bg-slate-700/20"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">{item.action}</p>
                  <p className="text-xs text-slate-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
