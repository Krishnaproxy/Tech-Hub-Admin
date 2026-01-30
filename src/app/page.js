"use client";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DollarSign, Users, ShoppingBag, TrendingUp, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from "react";

const data = [
  { name: 'Mon', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Tue', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Wed', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Thu', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Fri', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Sat', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Sun', uv: 3490, pv: 4300, amt: 2100 },
];

const stats = [
  { label: "Total Revenue", value: "$45,231.89", change: "+20.1%", icon: DollarSign, trend: "up" },
  { label: "Active Users", value: "+2350", change: "+180.1%", icon: Users, trend: "up" },
  { label: "Sales", value: "+12,234", change: "+19%", icon: ShoppingBag, trend: "up" },
  { label: "Active Now", value: "+573", change: "+201 since last hour", icon: TrendingUp, trend: "up" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-card hover:bg-card/80 transition-colors">
            <div className="flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
              <stat.icon className="text-primary h-4 w-4" />
            </div>
            <div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center">
                <span className="text-green-500 flex items-center mr-1">
                  {stat.change} <ArrowUpRight size={12} />
                </span>
                from last month
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4 pl-0">
          <div className="px-6 mb-4">
            <h3 className="font-semibold text-lg">Revenue Overview</h3>
          </div>
          <div className="h-[300px] w-full min-h-[300px]">
            {/* Charts must be client-side only to avoid hydration mismatches */}
            <ChartWrapper>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111520', border: '1px solid #1f2937', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="uv" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorUv)" />
              </AreaChart>
            </ChartWrapper>
          </div>
        </Card>

        <Card className="col-span-3">
          <div className="mb-4">
            <h3 className="font-semibold text-lg">Recent Sales</h3>
            <p className="text-sm text-muted-foreground">You made 265 sales this month.</p>
          </div>

          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center">
                    <div className="h-full w-full rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none text-white">Olivia Martin</p>
                    <p className="text-xs text-muted-foreground">olivia.martin@email.com</p>
                  </div>
                </div>
                <div className="font-medium text-white">+$1,999.00</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function ChartWrapper({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-full w-full bg-accent/3 animate-pulse rounded-lg" />;

  return (
    <ResponsiveContainer width="100%" height="100%">
      {children}
    </ResponsiveContainer>
  );
}
