import { Listing } from "@/types/marketplace";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  MoreHorizontal, 
  Eye, 
  Edit, 
  ToggleLeft, 
  Trash2, 
  ShoppingCart,
  Star
} from "lucide-react";
import { useT } from "@/hooks/useT";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMinorUnits } from "@/lib/money";

interface ListingCardProps {
  listing: Listing;
  onViewDetails: (listing: Listing) => void;
  onEdit: (listing: Listing) => void;
  onTogglePublish: (listing: Listing) => void;
  onDelete: (listing: Listing) => void;
}

const statusVariants: Record<string, "active" | "inactive" | "pending"> = {
  published: "active",
  draft: "pending",
  unpublished: "inactive",
};

export function ListingCard({
  listing,
  onViewDetails,
  onEdit,
  onTogglePublish,
  onDelete,
}: ListingCardProps) {
  const t = useT();
  const { settings } = useSettings();

  const isLowStock = listing.type === "product" && 
    !listing.unlimitedInventory && 
    listing.inventory !== undefined && 
    listing.inventory < 20;
  
  const isOutOfStock = listing.type === "product" && 
    !listing.unlimitedInventory && 
    listing.inventory === 0;

  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image */}
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-muted to-muted/50">
        {listing.mainImage ? (
          <img src={listing.mainImage} alt={listing.title} className="h-full w-full object-cover" />
        ) : (
          <span className="text-6xl">{listing.mainImageEmoji || "📦"}</span>
        )}
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium capitalize text-foreground">
            {listing.type === "product" ? t.product : t.service}
          </span>
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-1 items-end">
          <StatusBadge variant={statusVariants[listing.status]}>
            {listing.status === "published" ? t.published : listing.status === "draft" ? t.draft : t.unpublishListing}
          </StatusBadge>
          {listing.isFeatured && (
            <span className="flex items-center gap-1 rounded-full bg-primary/90 px-2 py-0.5 text-xs font-medium text-primary-foreground">
              <Star className="h-3 w-3" />
              {t.featured}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="mb-1 font-semibold text-foreground line-clamp-1">
          {listing.title}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">
          {listing.category}
        </p>

        {/* Price & Stock */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-foreground">
            {formatMinorUnits(listing.price, listing.currency, settings.language)}
          </span>
          {listing.type === "product" && (
            <span
              className={`text-sm ${
                isOutOfStock
                  ? "text-destructive"
                  : isLowStock
                  ? "text-warning"
                  : "text-muted-foreground"
              }`}
            >
              {listing.unlimitedInventory 
                ? t.unlimited 
                : isOutOfStock 
                  ? t.outOfStock 
                  : `${listing.inventory} ${t.inStock}`}
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          {/* Shown only when there is a real count — never a made-up "0 orders". */}
          {typeof listing.orders === "number" && (
            <div className="flex items-center gap-1.5">
              <ShoppingCart className="h-4 w-4" />
              <span>{listing.orders} {t.orders.toLowerCase()}</span>
            </div>
          )}
          {listing.allowReviews && listing.reviewCount > 0 && (
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span>{listing.averageRating?.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="text-xs text-muted-foreground">
            {listing.createdAt}
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => onViewDetails(listing)}>
                <Eye className="mr-2 h-4 w-4" />
                {t.viewDetails}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit(listing)}>
                <Edit className="mr-2 h-4 w-4" />
                {t.editListing}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onTogglePublish(listing)}>
                <ToggleLeft className="mr-2 h-4 w-4" />
                {listing.status === "published" ? t.unpublishListing : t.publishListing}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                onClick={() => onDelete(listing)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {t.deleteListing}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
