"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useState, useEffect } from "react";

const data = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 2000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
    { name: 'Jul', sales: 3490 },
];

const categoryData = [
    { name: 'Phones', value: 400 },
    { name: 'Laptops', value: 300 },
    { name: 'Audio', value: 300 },
    { name: 'Wearables', value: 200 },
];

const COLORS = ['#3B82F6', '#A855F7', '#10B981', '#F59E0B'];

export default function AnalyticsPage() {
    return (
        <div>
            <PageHeader
                title="Analytics"
                description="Detailed insights and reports."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold mb-6">Monthly Sales</h3>
                    <div className="h-[300px] w-full min-h-[300px]">
                        <ChartWrapper>
                            <BarChart data={data}>
                                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip
                                    cursor={{ fill: '#1f2937' }}
                                    contentStyle={{ backgroundColor: '#111520', border: '1px solid #1f2937', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="sales" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ChartWrapper>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-lg font-semibold mb-6">Sales by Category</h3>
                    <div className="h-[300px] w-full min-h-[300px]">
                        <ChartWrapper>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111520', border: '1px solid #1f2937', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ChartWrapper>
                    </div>
                    <div className="flex justify-center gap-4 mt-4">
                        {categoryData.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                                {entry.name}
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
