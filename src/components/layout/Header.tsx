import { Search, HelpCircle, LogOut, Menu, PanelLeft, PanelLeftClose } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminNotificationsBell } from "@/components/layout/AdminNotificationsBell";
import { useT } from "@/hooks/useT";
import { signOutAdmin, useAdminAuthStore } from "@/stores/adminAuthStore";
import { useAssociationAdminStore } from "@/stores/associationAdminStore";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface HeaderProps {
  title: string;
  subtitle?: string;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
  /** Opens the mobile navigation drawer (the hamburger shows below md only). */
  onOpenMobileNav?: () => void;
}

export function Header({ title, subtitle, sidebarCollapsed, onToggleSidebar, onOpenMobileNav }: HeaderProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const t = useT();
  const admin = useAdminAuthStore((state) => state.admin);
  const association = useAssociationAdminStore((state) => state.association);

  // Neutral label until the association's name loads (or if it can't) — never its id.
  const associationLabel = association?.name || t.yourAssociation;
  // Never fall back to the user id — ids are not displayed.
  const adminLabel = admin?.role?.name || "Association admin";

  const handleLogout = () => {
    signOutAdmin();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-6">
        {/* Left side: Sidebar Toggle + Association Selector + Title */}
        <div className="flex min-w-0 items-center gap-2 md:gap-4">
          {/* Mobile menu: opens the navigation drawer */}
          {onOpenMobileNav && (
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label={t.openMenu}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          {/* Sidebar Toggle */}
          {onToggleSidebar && (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={onToggleSidebar}
                  className="hidden h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:flex"
                >
                  {sidebarCollapsed ? (
                    <PanelLeft className="h-5 w-5" />
                  ) : (
                    <PanelLeftClose className="h-5 w-5" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              </TooltipContent>
            </Tooltip>
          )}

          {/* Association Scope */}
          <div className="hidden items-center gap-3 rounded-lg border border-border bg-card px-3 py-2 md:flex">
            {association?.avatarUrl ? (
              <img src={association.avatarUrl} alt={associationLabel} className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {associationLabel.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <p className="caption-small uppercase tracking-wider text-muted-foreground">
                {associationLabel}
              </p>
              <p className="label-small text-foreground line-clamp-1 max-w-[220px]">
                {adminLabel}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-border hidden md:block" />

          {/* Title */}
          <div className="min-w-0">
            <h1 className="page-title truncate text-lg sm:text-2xl">{title}</h1>
            {subtitle && <p className="body-small truncate text-muted-foreground">{subtitle}</p>}
          </div>
        </div>

        {/* Search & Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {/* Search */}
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder={t.search + "..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-search w-64 pl-10"
            />
          </div>

          {/* Help */}
          <button className="hidden h-9 w-9 items-center justify-center rounded-lg text-muted-foreground sm:flex transition-colors hover:bg-muted hover:text-foreground">
            <HelpCircle className="h-5 w-5" />
          </button>

          {/* Notifications: only what is directed to this admin about this association */}
          <AdminNotificationsBell associationId={admin?.scopeType === "ASSOCIATION" ? admin.scopeId ?? null : null} />

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            aria-label={t.logout}
            className="flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">{t.logout}</span>
          </button>
        </div>
      </div>
    </header>
  );
}