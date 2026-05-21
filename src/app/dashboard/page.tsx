"use client";

export default function DashboardPage() {
  const stats = [
    { label: "Total Products", value: "1,284", change: "+12%", color: "from-amber-500 to-orange-600" },
    { label: "Active Orders", value: "48", change: "+8%", color: "from-sky-500 to-blue-600" },
    { label: "Total Revenue", value: "₱284,500", change: "+23%", color: "from-emerald-500 to-green-600" },
    { label: "Customers", value: "3,612", change: "+5%", color: "from-violet-500 to-purple-600" },
  ];

  const recentActivity = [
    { action: "New order placed", detail: "Order #2841 by Maria Santos", time: "2 min ago", type: "order" },
    { action: "Product updated", detail: "Premium Dog Food - Stock adjusted", time: "15 min ago", type: "product" },
    { action: "New customer", detail: "Juan Dela Cruz registered", time: "1 hr ago", type: "customer" },
    { action: "Payment received", detail: "₱12,500 from Order #2839", time: "2 hrs ago", type: "payment" },
    { action: "Low stock alert", detail: "Cat Litter - 5L only 3 left", time: "3 hrs ago", type: "alert" },
  ];

  const typeStyles: Record<string, string> = {
    order: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    product: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    customer: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    payment: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    alert: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">Welcome back! Here&apos;s your store overview.</p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-slate-700/30 bg-slate-800/40 p-5 backdrop-blur-xl transition hover:border-slate-600/40 hover:shadow-xl"
          >
            <div
              className={`absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br ${stat.color} opacity-10 blur-2xl transition group-hover:opacity-20`}
            />
            <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
            <p className="mt-1 text-xs font-medium text-emerald-400">{stat.change} from last month</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-700/30 bg-slate-800/30 p-6 backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
          <div className="mt-5 space-y-1">
            {recentActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-xl px-4 py-3 transition hover:bg-slate-700/20"
              >
                <span
                  className={`mt-0.5 rounded-lg border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${typeStyles[item.type]}`}
                >
                  {item.type}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200">{item.action}</p>
                  <p className="truncate text-xs text-slate-500">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-slate-500">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions / To-do */}
        <div className="rounded-2xl border border-slate-700/30 bg-slate-800/30 p-6 backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
          <div className="mt-5 space-y-3">
            {[
              { label: "Add New Product", icon: "+", color: "from-amber-500 to-orange-600" },
              { label: "View Orders", icon: "⊞", color: "from-sky-500 to-blue-600" },
              { label: "Generate Report", icon: "◈", color: "from-emerald-500 to-green-600" },
            ].map((action) => (
              <button
                key={action.label}
                className="flex w-full items-center gap-3 rounded-xl border border-slate-700/30 bg-slate-800/40 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-600/40 hover:text-white backdrop-blur-sm"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${action.color} text-sm font-bold text-white shadow-lg`}
                >
                  {action.icon}
                </span>
                {action.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-700/30 bg-slate-800/20 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Store Status</p>
            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Products</span>
                <span className="font-medium text-white">1,284</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Orders today</span>
                <span className="font-medium text-white">18</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Revenue today</span>
                <span className="font-medium text-white">₱42,300</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
