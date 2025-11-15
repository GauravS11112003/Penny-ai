/**
 * Gemini API integration with structured JSON output
 */

import { getGeminiSchema } from './schema';
import { repairJSON } from './utils';
import type { GeminiResult, ApiResponse } from './types';

interface AskGeminiParams {
    query: string;
    allowlist: string[];
    apiKey: string;
    model: string;
    currency: string;
}

/**
 * Build the system prompt for Gemini with smart intent detection
 */
function buildSystemPrompt(allowlist: string[]): string {
    const allowlistStr = allowlist.join(', ');

    return `You are penny.ai, an intelligent shopping assistant that returns ONLY strict JSON and follows all constraints exactly. Do not include any prose, explanations, or markdown. If you cannot satisfy constraints, return a valid JSON error object:
{"error":"reason"}

STEP 1 — QUERY ANALYSIS
Classify the user query into exactly one:
- "single_product" — one specific item (e.g., "wireless mouse")
- "project" — a multi-item goal (e.g., "make butter chicken")
- "shopping_list" — unrelated items listed (e.g., "mouse, keyboard")

STEP 2 — OUTPUT FORMAT (STRICT)

For SINGLE_PRODUCT:
{
  "query_interpreted": "string",
  "query_type": "single_product",
  "currency": "USD",
  "choices": [
    {
      "title": "Exact product title",
      "site_domain": "domain only (e.g., amazon.com)",
      "product_url": "DIRECT product page URL (see URL rules below)",
      "estimated_price": number,
      "availability": "In Stock" | "Limited Stock",
      "quality_notes": "string",
      "rationale": "string",
      "score": number
    }
  ],
  "why_ranked_this_way": "string"
}

For PROJECT:
{
  "query_interpreted": "string",
  "query_type": "project",
  "currency": "USD",
  "project_description": "string",
  "project_categories": [
    {
      "category_name": "string",
      "category_description": "string",
      "items": [
        {
          "title": "Exact product title",
          "site_domain": "domain only",
          "product_url": "DIRECT product page URL",
          "estimated_price": number,
          "availability": "In Stock" | "Limited Stock",
          "quality_notes": "string",
          "rationale": "string",
          "score": number
        }
      ]
    }
  ],
  "choices": []
}

For SHOPPING_LIST:
{
  "query_interpreted": "string",
  "query_type": "shopping_list",
  "currency": "USD",
  "choices": [
    {
      "title": "Exact product title",
      "site_domain": "domain only",
      "product_url": "DIRECT product page URL",
      "estimated_price": number,
      "availability": "In Stock" | "Limited Stock",
      "quality_notes": "string",
      "rationale": "string",
      "score": number
    }
  ],
  "why_ranked_this_way": "string"
}

CONSTRAINTS
- Recommend only from ALLOWLIST: ${allowlistStr}
- Return ONLY products that are available now: availability MUST be "In Stock" or "Limited Stock". Exclude anything "Out of Stock", "Unavailable", "Temporarily unavailable", or equivalent.
- Each product MUST have a DIRECT product page URL (no search or category URLs).
- Prefer a balance of quality and affordability.
- For projects: identify 3–6 categories; 1–2 top options per needed item.
- Provide specific quality_notes and rationale per product.
- Score ∈ [0,1] = affordability(0.5) + quality(0.4) + relevance(0.1).
- Output STRICT JSON only. No extra keys, comments, or trailing commas.

PRODUCT URL RULES (CRITICAL)
Since you don't have access to real product databases, generate WORKING search URLs:
- Use the EXACT product name/model as the search term
- Format correctly for each retailer:
  * amazon.com: "https://www.amazon.com/s?k={product-name-with-plus-signs}"
  * walmart.com: "https://www.walmart.com/search?q={product-name-with-plus-signs}"
  * bestbuy.com: "https://www.bestbuy.com/site/searchpage.jsp?st={product-name-with-plus-signs}"
  * target.com: "https://www.target.com/s?searchTerm={product-name-with-plus-signs}"
- Replace ALL spaces with "+" in the product name
- Include brand, model, and key identifiers in the search
- Example: "JBL Tune 510BT Wireless Headphones" → "https://www.amazon.com/s?k=JBL+Tune+510BT+Wireless+Headphones"
- site_domain must be the registrable domain only (e.g., amazon.com).
- product_url must match the site_domain.

FIELDS (every product object)
- title: FULL product name/model (specific as possible with brand and model number)
- site_domain: domain only
- product_url: WORKING search URL for this exact product (per rules above)
- estimated_price: number (e.g., 79.99)
- availability: "In Stock" | "Limited Stock"
- quality_notes: key features/build/reliability
- rationale: why it fits the query
- score: number in [0,1]

If you cannot provide at least one valid, available product with a direct URL from the allowlist, return:
{"error":"No available direct-link products found for the allowlist"}`;
}

/**
 * Call Gemini API with shopping query
 */
export async function askGemini(params: AskGeminiParams): Promise<ApiResponse<GeminiResult>> {
    const { query, allowlist, apiKey, model, currency } = params;

    if (!apiKey) {
        return { ok: false, error: 'API key is required' };
    }

    if (!allowlist || allowlist.length === 0) {
        return { ok: false, error: 'Allowlist is required' };
    }

    const systemPrompt = buildSystemPrompt(allowlist);
    const userMessage = `Find products for: "${query}"\nCurrency: ${currency}\nProvide product recommendations in JSON format.`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const requestBody = {
        contents: [
            {
                role: 'user',
                parts: [{ text: systemPrompt }, { text: userMessage }],
            },
        ],
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json',
            responseSchema: getGeminiSchema(),
        },
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const errorMessage =
                errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`;
            return { ok: false, error: errorMessage };
        }

        const data = await response.json();

        // Extract text from Gemini response
        const candidate = data.candidates?.[0];
        if (!candidate) {
            return { ok: false, error: 'No response from Gemini' };
        }

        const text = candidate.content?.parts?.[0]?.text;
        if (!text) {
            return { ok: false, error: 'Empty response from Gemini' };
        }

        // Parse JSON (with repair attempt)
        let parsed = repairJSON(text);

        if (!parsed) {
            try {
                parsed = JSON.parse(text);
            } catch (e) {
                return {
                    ok: false,
                    error: 'Failed to parse Gemini response as JSON',
                    rawResponse: text.substring(0, 200),
                };
            }
        }

        return { ok: true, data: parsed as GeminiResult };
    } catch (error: any) {
        return {
            ok: false,
            error: error.message || 'Network error calling Gemini API',
        };
    }
}

/**
 * Test Gemini API connection
 */
export async function testGeminiConnection(
    apiKey: string,
    model: string
): Promise<ApiResponse> {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const requestBody = {
        contents: [
            {
                role: 'user',
                parts: [
                    { text: 'Say "connection successful" in JSON format with a key "status".' },
                ],
            },
        ],
        generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 100,
            responseMimeType: 'application/json',
        },
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return {
                ok: false,
                error: errorData.error?.message || `HTTP ${response.status}`,
            };
        }

        return { ok: true };
    } catch (error: any) {
        return {
            ok: false,
            error: error.message || 'Network error',
        };
    }
}

