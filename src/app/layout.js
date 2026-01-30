import "./globals.css";
import { AdminShell } from "@/components/layout/AdminShell";

export const metadata = {
  title: "TechHub Admin",
  description: "E-commerce Admin Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary" suppressHydrationWarning>
        <AdminShell>
          {children}
        </AdminShell>
      </body>
    </html>
  );
}
