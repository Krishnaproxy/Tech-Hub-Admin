"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Eye } from "lucide-react";

const orders = [
    { id: "#ORD-7234", customer: "Olivia Martin", date: "Feb 20, 2024", total: "$1,999.00", status: "completed", items: 2 },
    { id: "#ORD-7233", customer: "Jackson Lee", date: "Feb 19, 2024", total: "$39.00", status: "processing", items: 1 },
    { id: "#ORD-7232", customer: "Isabella Nguyen", date: "Feb 19, 2024", total: "$299.00", status: "completed", items: 3 },
    { id: "#ORD-7231", customer: "William Kim", date: "Feb 18, 2024", total: "$99.00", status: "cancelled", items: 1 },
    { id: "#ORD-7230", customer: "Sofia Davis", date: "Feb 18, 2024", total: "$1,299.00", status: "completed", items: 4 },
];

export default function OrdersPage() {
    return (
        <div>
            <PageHeader
                title="Orders"
                description="View and manage customer orders."
            />

            <Card className="p-0 border-0 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium text-white">{order.id}</TableCell>
                                <TableCell>{order.customer}</TableCell>
                                <TableCell>{order.date}</TableCell>
                                <TableCell>{order.items} items</TableCell>
                                <TableCell className="font-medium text-white">{order.total}</TableCell>
                                <TableCell>
                                    <Badge variant={order.status === 'completed' ? 'success' : order.status === 'processing' ? 'warning' : 'danger'}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <button className="p-2 hover:bg-accent rounded-lg transition-colors text-muted-foreground hover:text-white">
                                        <Eye size={16} />
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>

            <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground px-1">
                <div>Showing 1-5 of 128 orders</div>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-border rounded-lg disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 border border-border rounded-lg hover:bg-accent hover:text-white">Next</button>
                </div>
            </div>
        </div>
    );
}
