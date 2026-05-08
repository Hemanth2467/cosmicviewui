import { useState } from "react";
import { User, Bell, Shield, CreditCard, Save } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Switch } from "@/components/ui/switch";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function Settings() {
  const [tab, setTab] = useState("profile");

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account and preferences" />

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <nav className="glass rounded-2xl p-2 h-fit animate-fade-in">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                tab === t.id
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </nav>

        <div className="glass rounded-2xl p-6 md:p-8 animate-fade-in">
          {tab === "profile" && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 pb-6 border-b border-border/40">
                <div className="h-20 w-20 rounded-2xl bg-gradient-primary flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-glow">AK</div>
                <div>
                  <h3 className="font-semibold text-lg">Alex Kim</h3>
                  <p className="text-sm text-muted-foreground">alex@nebula.app</p>
                  <button className="mt-2 text-xs text-primary-glow hover:underline">Change avatar</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Full name" defaultValue="Alex Kim" />
                <Field label="Email" defaultValue="alex@nebula.app" />
                <Field label="Phone" defaultValue="+1 (555) 123-4567" />
                <Field label="Company" defaultValue="Nebula Commerce" />
                <div className="md:col-span-2">
                  <Field label="Bio" defaultValue="Building beautiful commerce experiences." textarea />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border/40">
                <button className="h-10 px-5 rounded-xl bg-secondary/50 text-sm font-medium hover:bg-secondary transition-colors">Cancel</button>
                <button className="h-10 px-5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-glow">
                  <Save className="h-4 w-4" /> Save changes
                </button>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="space-y-1">
              <h3 className="font-semibold mb-4">Notification preferences</h3>
              {[
                { title: "New orders", desc: "Get notified when a new order is placed" },
                { title: "Low stock alerts", desc: "Receive alerts when products run low" },
                { title: "Customer signups", desc: "Notify me when new customers register" },
                { title: "Weekly reports", desc: "Email summary of store performance" },
                { title: "Marketing tips", desc: "Product news and growth tips" },
              ].map((n, i) => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-border/30 last:border-0">
                  <div>
                    <p className="font-medium text-sm">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch defaultChecked={i < 3} />
                </div>
              ))}
            </div>
          )}

          {tab === "security" && (
            <div className="space-y-6">
              <h3 className="font-semibold">Security</h3>
              <Field label="Current password" type="password" />
              <Field label="New password" type="password" />
              <Field label="Confirm new password" type="password" />
              <div className="flex items-center justify-between pt-4 border-t border-border/30">
                <div>
                  <p className="font-medium text-sm">Two-factor authentication</p>
                  <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          )}

          {tab === "billing" && (
            <div className="space-y-6">
              <div className="rounded-2xl p-6 bg-gradient-primary text-primary-foreground">
                <p className="text-xs opacity-80">Current plan</p>
                <h3 className="text-2xl font-bold mt-1">Pro · $49/mo</h3>
                <p className="text-xs opacity-80 mt-2">Renews on May 28, 2026</p>
                <button className="mt-4 h-9 px-4 rounded-lg bg-background/20 backdrop-blur text-xs font-semibold hover:bg-background/30 transition-colors">Manage plan</button>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-sm">Payment method</h4>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/40 border border-border/40">
                  <div className="h-10 w-14 rounded-lg bg-gradient-accent flex items-center justify-center text-xs font-bold text-primary-foreground">VISA</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 08/28</p>
                  </div>
                  <button className="text-xs text-primary-glow hover:underline">Update</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, defaultValue, type = "text", textarea }: { label: string; defaultValue?: string; type?: string; textarea?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-2">{label}</label>
      {textarea ? (
        <textarea
          defaultValue={defaultValue}
          rows={3}
          className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:border-primary/50 transition-all resize-none"
        />
      ) : (
        <input
          type={type}
          defaultValue={defaultValue}
          className="w-full h-10 px-4 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:border-primary/50 transition-all"
        />
      )}
    </div>
  );
}
