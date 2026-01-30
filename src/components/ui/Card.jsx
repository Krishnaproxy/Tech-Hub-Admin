import { cn } from "@/lib/utils";

export function Card({ className, children, ...props }) {
    return (
        <div className={cn("bg-card border border-border rounded-xl p-6", className)} {...props}>
            {children}
        </div>
    );
}
