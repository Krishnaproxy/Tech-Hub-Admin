import { Plus } from "lucide-react";

export function PageHeader({ title, description, action, onAction }) {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
                <h1 className="text-3xl font-bold mb-1">{title}</h1>
                <p className="text-muted-foreground">{description}</p>
            </div>
            {action && (
                <button
                    onClick={onAction}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-lg shadow-primary/25"
                >
                    <Plus size={18} />
                    {action}
                </button>
            )}
        </div>
    );
}
