"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MoreHorizontal } from "lucide-react";

const users = [
    { id: 1, name: "Olivia Martin", email: "olivia.martin@email.com", role: "admin", joined: "Feb 20, 2024", status: "active" },
    { id: 2, name: "Jackson Lee", email: "jackson.lee@email.com", role: "customer", joined: "Feb 19, 2024", status: "active" },
    { id: 3, name: "Isabella Nguyen", email: "isabella.nguyen@email.com", role: "customer", joined: "Feb 19, 2024", status: "inactive" },
    { id: 4, name: "William Kim", email: "william.kim@email.com", role: "customer", joined: "Feb 18, 2024", status: "blocked" },
];

export default function UsersPage() {
    return (
        <div>
            <PageHeader
                title="Users"
                description="Manage user access and roles."
                action="Add User"
                onAction={() => alert("Add User")}
            />

            <Card className="p-0 border-0 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Joined</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium text-white">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell className="capitalize">{user.role}</TableCell>
                                <TableCell>{user.joined}</TableCell>
                                <TableCell>
                                    <Badge variant={user.status === 'active' ? 'success' : user.status === 'inactive' ? 'secondary' : 'danger'}>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <button className="p-2 hover:bg-accent rounded-lg transition-colors text-muted-foreground hover:text-white">
                                        <MoreHorizontal size={16} />
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>

            <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground px-1">
                <div>Showing 1-4 of 48 users</div>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-border rounded-lg disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 border border-border rounded-lg hover:bg-accent hover:text-white">Next</button>
                </div>
            </div>
        </div>
    );
}
