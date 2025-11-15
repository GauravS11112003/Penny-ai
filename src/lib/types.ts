/**
 * Core type definitions for ShopWhisper
 */

export interface ProductChoice {
    title: string;
    site_domain: string;
    product_url: string;
    estimated_price: number;
    availability: 'In Stock' | 'Limited Stock';
    quality_notes: string;
    rationale: string;
    score: number;
    description?: string;
    qualityTier?: string;
    _affordabilityScore?: number;
    _qualityScore?: number;
    _fitScore?: number;
    _compositeScore?: number;
}

export interface ProjectCategory {
    category_name: string;
    category_description: string;
    items: ProductChoice[];
}

export interface GeminiResult {
    query_interpreted: string;
    query_type: 'single_product' | 'project' | 'shopping_list';
    currency: string;
    choices: ProductChoice[];
    project_categories?: ProjectCategory[];
    project_description?: string;
    why_ranked_this_way?: string;
}

export interface Settings {
    provider: 'gemini' | 'openai';
    apiKey: string;
    model: string;
    allowlist: string;
    agentType: 'content-script' | 'webhook';
    agentWebhook: string;
    currency: string;
}

export interface AgentPayload {
    query: string;
    best_choice: ProductChoice;
    all_choices: ProductChoice[];
    timestamp: string;
}

export interface ApiResponse<T = any> {
    ok: boolean;
    data?: T;
    error?: string;
    rawResponse?: string;
}

export interface ValidationResult {
    valid: boolean;
    errors: string[];
}

export interface AllowlistValidation {
    valid: boolean;
    formatted: string;
    domains: string[];
    errors: string[];
}

export interface FilterResult {
    filtered: ProductChoice[];
    removed: Array<ProductChoice & { reason: string }>;
}

