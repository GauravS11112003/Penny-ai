/**
 * Product card component - professional, clean design
 */
import type { ProductChoice, GeminiResult } from '../lib/types';
import { formatPrice, cn } from '../lib/utils';
import { useChromeMessaging } from '../hooks/useChromeMessaging';
import { useToast } from '../hooks/useToast';
import { ExternalLink, ShoppingCart, Star, Tag } from 'lucide-react';

interface ProductCardProps {
    choice: ProductChoice;
    rank?: number;
    totalChoices: number;
    metadata: GeminiResult;
    style?: React.CSSProperties;
}

export function ProductCard({ choice, rank, totalChoices, metadata, style }: ProductCardProps) {
    const { openProduct, addToCart } = useChromeMessaging();
    const { showToast } = useToast();

    const handleOpenProduct = async () => {
        const result = await openProduct(choice.product_url);
        if (result.ok) {
            showToast('Opening product...', 'success');
        } else {
            showToast(result.error || 'Failed to open product', 'error');
        }
    };

    const handleAddToCart = async () => {
        // Show loading toast
        showToast('Adding to cart...', 'info');

        const result = await addToCart(choice.product_url);

        if (result.ok) {
            showToast('✓ Added to cart successfully!', 'success');
        } else {
            showToast(result.error || 'Could not add to cart automatically. Please add manually.', 'warning');
        }
    };

    const getTierBadgeClass = () => {
        if (!choice.qualityTier) return 'product-badge-good';
        if (choice.qualityTier.includes('Excellent')) return 'product-badge-excellent';
        if (choice.qualityTier.includes('Good')) return 'product-badge-good';
        return 'product-badge-budget';
    };

    return (
        <div className="product-card animate-fade-in" style={style}>
            {/* Header with rank and tier */}
            <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                    {rank !== undefined && totalChoices > 1 && (
                        <div className={cn(
                            "flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold",
                            rank === 1 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                        )}>
                            {rank}
                        </div>
                    )}
                    <div className="badge badge-secondary">
                        <Tag className="h-3 w-3" />
                        {choice.site_domain}
                    </div>
                </div>
                {choice.qualityTier && (
                    <span className={cn('badge', getTierBadgeClass())}>
                        {choice.qualityTier}
                    </span>
                )}
            </div>

            {/* Product title */}
            <h3 className="text-lg font-semibold text-foreground leading-tight mb-3">
                {choice.title}
            </h3>

            {/* Product description if available */}
            {choice.description && (
                <div className="mb-3 p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                        {choice.description}
                    </p>
                </div>
            )}

            {/* Price and score */}
            <div className="flex items-center gap-4 mb-4">
                <div className="text-2xl font-bold text-primary">
                    {formatPrice(choice.estimated_price, metadata.currency)}
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold">{(choice.score * 100).toFixed(0)}%</span>
                    <span className="text-muted-foreground">match</span>
                </div>
            </div>

            {/* Quality Notes */}
            {choice.quality_notes && (
                <div className="space-y-1.5 mb-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Quality Notes
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                        {choice.quality_notes}
                    </p>
                </div>
            )}

            {/* Rationale */}
            {choice.rationale && (
                <div className="space-y-1.5 mb-4">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Why This Pick
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                        {choice.rationale}
                    </p>
                </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t">
                <button
                    onClick={handleOpenProduct}
                    className="btn btn-outline flex-1 gap-2"
                >
                    <ExternalLink className="h-4 w-4" />
                    View
                </button>
                <button
                    onClick={handleAddToCart}
                    className="btn btn-primary flex-1 gap-2"
                    title="Add to Amazon Cart"
                >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
