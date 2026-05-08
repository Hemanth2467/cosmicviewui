import { useMemo, useState } from "react";
import { Search, Download } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { orders, OrderStatus } from "@/lib/mockData";

const statuses: ("all" | OrderStatus)[] = ["all", "pending", "shipped", "delivered", "cancelled"];

export default function Orders() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | OrderStatus>("all");

  const filtered = useMemo(
    () => orders.filter((o) => (status === "all" || o.status === status) && (o.id.toLowerCase().includes(query.toLowerCase()) || o.customer.toLowerCase().includes(query.toLowerCase()))),
    [query, status]
  );

  const counts = useMemo(() => ({
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  }), []);

  return (
    <div className="space-y-6">
      <PageHeader title="Orders" description="Manage and track all customer orders">
        <button className="h-10 px-4 rounded-xl glass glass-hover text-sm font-semibold flex items-center gap-2">
          <Download className="h-4 w-4" /> Export
        </button>
      </PageHeader>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`glass rounded-2xl p-4 text-left transition-all ${status === s ? "border-primary/60 shadow-glow" : "glass-hover"}`}
          >
            <p className="text-xs text-muted-foreground capitalize">{s}</p>
            <p className="text-2xl font-bold mt-1">{counts[s]}</p>
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-4 animate-fade-in">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order ID or customer..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="glass rounded-2xl overflow-hidden animate-fade-in">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/30">
              <tr className="text-left text-xs text-muted-foreground">
                <th className="px-6 py-4 font-medium">Order ID</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Items</th>
                <th className="px-6 py-4 font-medium">Total</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-t border-border/30 hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-4 font-medium">{o.id}</td>
                  <td className="px-6 py-4">{o.customer}</td>
                  <td className="px-6 py-4 text-muted-foreground">{o.date}</td>
                  <td className="px-6 py-4">{o.items}</td>
                  <td className="px-6 py-4 font-semibold">${o.total}</td>
                  <td className="px-6 py-4"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
