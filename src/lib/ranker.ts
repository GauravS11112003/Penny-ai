/**
 * Product ranking and scoring logic
 * Emphasizes quality and affordability
 */

import type { ProductChoice } from './types';

interface RankOptions {
    affordabilityWeight?: number;
    qualityWeight?: number;
    fitWeight?: number;
}

/**
 * Calculate affordability score (lower price = higher score)
 */
function calculateAffordabilityScore(price: number, maxPrice: number): number {
    if (maxPrice === 0) return 1;
    // Inverse relationship: lower price = higher score
    return 1 - price / (maxPrice * 1.1); // 1.1 to avoid 0 score at max
}

/**
 * Rerank choices based on quality, price, and fit
 */
export function rerank(choices: ProductChoice[], options: RankOptions = {}): ProductChoice[] {
    if (!choices || choices.length === 0) return [];

    // Default weights: affordability 0.5, quality 0.4, fit 0.1
    const weights = {
        affordability: options.affordabilityWeight || 0.5,
        quality: options.qualityWeight || 0.4,
        fit: options.fitWeight || 0.1,
    };

    // Find price range for affordability calculation
    const prices = choices.map((c) => c.estimated_price || 0);
    const maxPrice = Math.max(...prices);

    // Calculate composite score for each choice
    const scored = choices.map((choice) => {
        const price = choice.estimated_price || 0;
        const qualityScore = choice.score || 0.5;

        // Affordability: lower price is better
        const affordabilityScore = calculateAffordabilityScore(price, maxPrice);

        // Fit: use the original score
        const fitScore = qualityScore;

        // Composite score
        const compositeScore =
            weights.affordability * affordabilityScore +
            weights.quality * qualityScore +
            weights.fit * fitScore;

        return {
            ...choice,
            _affordabilityScore: affordabilityScore,
            _qualityScore: qualityScore,
            _fitScore: fitScore,
            _compositeScore: compositeScore,
            score: compositeScore,
        };
    });

    // Sort by composite score (descending)
    scored.sort((a, b) => (b._compositeScore || 0) - (a._compositeScore || 0));

    // Keep top 3
    return scored.slice(0, 3);
}

/**
 * Add quality tier labels based on score
 */
export function addQualityTiers(choices: ProductChoice[]): ProductChoice[] {
    return choices.map((choice) => {
        const score = choice.score || 0;
        let tier: string;

        if (score >= 0.8) {
            tier = 'Excellent Value';
        } else if (score >= 0.6) {
            tier = 'Good Choice';
        } else if (score >= 0.4) {
            tier = 'Budget Option';
        } else {
            tier = 'Consider Carefully';
        }

        return {
            ...choice,
            qualityTier: tier,
        };
    });
}

/**
 * Generate comparative insights for ranked choices
 */
export function generateInsights(choices: ProductChoice[]): string {
    if (choices.length === 0) return '';
    if (choices.length === 1) return 'Single best option found.';

    const prices = choices.map((c) => c.estimated_price);
    const priceDiff = Math.max(...prices) - Math.min(...prices);

    const insights: string[] = [];

    if (priceDiff > 20) {
        insights.push(`Price range: $${priceDiff.toFixed(2)} difference`);
    }

    if ((choices[0]._affordabilityScore || 0) > 0.8) {
        insights.push('Top pick is highly affordable');
    }

    if ((choices[0]._qualityScore || 0) > 0.8) {
        insights.push('Top pick has excellent quality ratings');
    }

    return insights.join(' • ');
}

