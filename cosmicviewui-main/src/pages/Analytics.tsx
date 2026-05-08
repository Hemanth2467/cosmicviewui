import { Bar, BarChart, CartesianGrid, Line, LineChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { Activity, Eye, MousePointerClick, ShoppingBag } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { revenueData, trafficData, performanceData } from "@/lib/mockData";

const tooltipStyle = {
  background: "hsl(222 45% 9% / 0.95)",
  border: "1px solid hsl(217 50% 40% / 0.3)",
  borderRadius: "12px",
  color: "hsl(210 40% 98%)",
};

export default function Analytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Deep insights into store performance" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Page Views" value="184.2K" change={14.2} icon={Eye} gradient="primary" />
        <StatCard title="Unique Visitors" value="42.8K" change={9.5} icon={Activity} gradient="accent" />
        <StatCard title="Click Rate" value="6.4%" change={1.8} icon={MousePointerClick} gradient="success" />
        <StatCard title="Conversion" value="4.8%" change={-0.6} icon={ShoppingBag} gradient="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6 animate-fade-in">
          <h3 className="font-semibold mb-1">Traffic Sources</h3>
          <p className="text-xs text-muted-foreground mb-4">This week</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 20%)" />
              <XAxis dataKey="day" stroke="hsl(215 20% 70%)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(215 20% 70%)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(217 91% 60% / 0.1)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="organic" stackId="a" fill="hsl(217 91% 60%)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="direct" stackId="a" fill="hsl(199 89% 65%)" />
              <Bar dataKey="social" stackId="a" fill="hsl(252 87% 67%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-2xl p-6 animate-fade-in">
          <h3 className="font-semibold mb-1">Performance vs Target</h3>
          <p className="text-xs text-muted-foreground mb-4">Key metrics</p>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={performanceData}>
              <PolarGrid stroke="hsl(217 33% 20%)" />
              <PolarAngleAxis dataKey="metric" stroke="hsl(215 20% 70%)" fontSize={12} />
              <Radar name="Actual" dataKey="value" stroke="hsl(217 91% 60%)" fill="hsl(217 91% 60%)" fillOpacity={0.4} />
              <Radar name="Target" dataKey="target" stroke="hsl(199 89% 65%)" fill="hsl(199 89% 65%)" fillOpacity={0.2} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass rounded-2xl p-6 animate-fade-in">
        <h3 className="font-semibold mb-1">Revenue Trend</h3>
        <p className="text-xs text-muted-foreground mb-4">Year-over-year performance</p>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 20%)" />
            <XAxis dataKey="month" stroke="hsl(215 20% 70%)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(215 20% 70%)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="revenue" stroke="hsl(217 91% 60%)" strokeWidth={3} dot={{ fill: "hsl(217 91% 60%)", r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
