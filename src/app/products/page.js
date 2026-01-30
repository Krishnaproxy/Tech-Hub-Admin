"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Edit, Trash, MoreHorizontal } from "lucide-react";
import Image from "next/image";

const products = [
    { id: 1, name: "Quantum Phone X", price: 999, rating: 4.9, category: "phones", stock: 120, status: "active", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
    { id: 2, name: "Nebula Pro Laptop", price: 1499, rating: 5.0, category: "laptops", stock: 45, status: "low_stock", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853" },
    { id: 3, name: "Sonic Wireless Pods", price: 199, rating: 4.8, category: "audio", stock: 200, status: "active", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
    { id: 4, name: "Titan Smart Watch", price: 299, rating: 4.7, category: "wearables", stock: 0, status: "out_of_stock", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
    { id: 5, name: "Apex Gaming Console", price: 499, rating: 4.9, category: "gaming", stock: 75, status: "active", img: "https://images.unsplash.com/photo-1486401899868-0e435ed85128" },
];

export default function ProductsPage() {
    return (
        <div>
            <PageHeader
                title="Products"
                description="Manage your product catalog, inventory, and pricing."
                action="Add Product"
                onAction={() => alert("Add Product Modal")}
            />

            <Card className="p-0 border-0 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="w-[100px]">Image</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Stock</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell>
                                    <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-accent">
                                        <Image src={product.img} alt={product.name} fill className="object-cover" />
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium text-white">{product.name}</TableCell>
                                <TableCell className="capitalize">{product.category}</TableCell>
                                <TableCell>${product.price}</TableCell>
                                <TableCell>{product.stock}</TableCell>
                                <TableCell>
                                    <Badge variant={product.status === 'active' ? 'success' : product.status === 'low_stock' ? 'warning' : 'danger'}>
                                        {product.status.replace('_', ' ')}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 hover:bg-accent rounded-lg transition-colors text-muted-foreground hover:text-white">
                                            <Edit size={16} />
                                        </button>
                                        <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-muted-foreground hover:text-red-500">
                                            <Trash size={16} />
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>

            <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground px-1">
                <div>Showing 1-5 of 32 products</div>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-border rounded-lg disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 border border-border rounded-lg hover:bg-accent hover:text-white">Next</button>
                </div>
            </div>
        </div>
    );
}
