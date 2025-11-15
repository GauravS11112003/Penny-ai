/**
 * ProjectView - Display project/recipe results with grouped categories
 */

import { type GeminiResult } from '../lib/types';
import { ProductCard } from './ProductCard';
import { Package, ChefHat } from 'lucide-react';

interface ProjectViewProps {
    metadata: GeminiResult;
}

export function ProjectView({ metadata }: ProjectViewProps) {
    const { project_categories, project_description, query_interpreted } = metadata;

    if (!project_categories || project_categories.length === 0) {
        return null;
    }

    // Calculate total items and estimated cost
    const totalItems = project_categories.reduce((sum, cat) => sum + cat.items.length, 0);
    const estimatedTotal = project_categories.reduce(
        (sum, cat) => sum + cat.items.reduce((catSum, item) => catSum + item.estimated_price, 0),
        0
    );

    return (
        <div className="space-y-6">
            {/* Project Header */}
            <div className="card p-6 bg-primary-50 border-primary-200 animate-fade-in">
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary">
                            <ChefHat className="h-6 w-6 text-white" />
                        </div>
                    </div>
                    <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">
                            {query_interpreted}
                        </h3>
                        {project_description && (
                            <p className="text-sm text-muted-foreground">
                                {project_description}
                            </p>
                        )}
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1.5">
                                <Package className="h-4 w-4 text-primary-600" />
                                <span className="font-medium">{totalItems} items</span>
                                <span className="text-muted-foreground">needed</span>
                            </div>
                            <div className="text-muted-foreground">•</div>
                            <div>
                                <span className="text-muted-foreground">Est. total: </span>
                                <span className="font-semibold text-primary-600">
                                    ${estimatedTotal.toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories */}
            {project_categories.map((category, categoryIndex) => (
                <div
                    key={categoryIndex}
                    className="space-y-3 animate-fade-in"
                    style={{ animationDelay: `${(categoryIndex + 1) * 100}ms` }}
                >
                    {/* Category Header */}
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-100 text-primary-700 font-bold text-sm">
                                {categoryIndex + 1}
                            </div>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-lg font-semibold text-foreground">
                                {category.category_name}
                            </h4>
                            {category.category_description && (
                                <p className="text-sm text-muted-foreground">
                                    {category.category_description}
                                </p>
                            )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {category.items.length} {category.items.length === 1 ? 'option' : 'options'}
                        </div>
                    </div>

                    {/* Category Items */}
                    <div className="ml-11 space-y-3">
                        {category.items.map((item, itemIndex) => (
                            <ProductCard
                                key={`${categoryIndex}-${itemIndex}`}
                                choice={item}
                                rank={category.items.length > 1 ? itemIndex + 1 : undefined}
                                totalChoices={category.items.length}
                                metadata={metadata}
                                style={{
                                    animationDelay: `${(categoryIndex + 1) * 100 + (itemIndex + 1) * 50}ms`
                                }}
                            />
                        ))}
                    </div>
                </div>
            ))}

            {/* Shopping Tips */}
            <div
                className="card p-4 bg-blue-50 border-blue-200 animate-fade-in"
                style={{
                    animationDelay: `${(project_categories.length + 1) * 100 + totalItems * 50}ms`
                }}
            >
                <p className="text-sm text-blue-900">
                    <span className="font-semibold">💡 Tip: </span>
                    Compare options within each category to find the best value.
                    All products are from your trusted stores.
                </p>
            </div>
        </div>
    );
}

