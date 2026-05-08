import { useMemo, useState } from "react";
import { Search, UserPlus, Mail } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { customers } from "@/lib/mockData";

export default function Customers() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => customers.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Customers" description={`${customers.length} customers · ${customers.filter((c) => c.status === "active").length} active`}>
        <button className="h-10 px-4 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-glow">
          <UserPlus className="h-4 w-4" /> Invite
        </button>
      </PageHeader>

      <div className="glass rounded-2xl p-4 animate-fade-in">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c, i) => (
          <div key={c.id} className="glass glass-hover rounded-2xl p-5 animate-scale-in" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex items-start gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground shrink-0">
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{c.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 truncate">
                  <Mail className="h-3 w-3 shrink-0" /> {c.email}
                </p>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border/30">
              <div>
                <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Orders</p>
                <p className="text-lg font-bold">{c.orders}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Spent</p>
                <p className="text-lg font-bold">${c.spent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Joined</p>
                <p className="text-xs font-medium mt-1">{c.joined}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
