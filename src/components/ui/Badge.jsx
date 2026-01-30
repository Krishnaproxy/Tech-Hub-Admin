import { cn } from "@/lib/utils";

export function Badge({ children, variant = "default", className }) {
    const variants = {
        default: "bg-primary/10 text-primary border-primary/20",
        success: "bg-green-500/10 text-green-500 border-green-500/20",
        warning: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
        danger: "bg-red-500/10 text-red-500 border-red-500/20",
        secondary: "bg-secondary/10 text-secondary border-secondary/20",
    };

    return (
        <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border", variants[variant], className)}>
            {children}
        </span>
    );
}
