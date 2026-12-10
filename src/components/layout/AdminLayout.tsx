import { ReactNode, useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { cn } from "@/lib/utils";
import { useT } from "@/hooks/useT";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AdminLayout({ children, title, subtitle }: AdminLayoutProps) {
  const t = useT();
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem("sidebar-collapsed");
    return saved ? JSON.parse(saved) : false;
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", JSON.stringify(collapsed));
  }, [collapsed]);

  const toggleSidebar = () => setCollapsed(!collapsed);

  return (
    <TooltipProvider delayDuration={0}>
      <div className="min-h-screen bg-background">
        {/* Desktop sidebar (hidden below md) */}
        <Sidebar collapsed={collapsed} onToggle={toggleSidebar} />

        {/* Mobile drawer: the same menu, never icon-only */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-64 max-w-[85vw] border-sidebar-border p-0 md:hidden">
            <SheetTitle className="sr-only">{t.navMenu}</SheetTitle>
            <SheetDescription className="sr-only">{t.navMenu}</SheetDescription>
            <Sidebar
              variant="drawer"
              collapsed={false}
              onToggle={toggleSidebar}
              onNavigate={() => setMobileOpen(false)}
            />
          </SheetContent>
        </Sheet>

        <div className={cn(
          "ml-0 transition-all duration-300",
          collapsed ? "md:ml-16" : "md:ml-64"
        )}>
          <Header
            title={title}
            subtitle={subtitle}
            sidebarCollapsed={collapsed}
            onToggleSidebar={toggleSidebar}
            onOpenMobileNav={() => setMobileOpen(true)}
          />
          <main className="p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </TooltipProvider>
  );
}
