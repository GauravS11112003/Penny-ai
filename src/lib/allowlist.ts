/**
 * Domain allowlist management and validation
 */

import type { ProductChoice, AllowlistValidation, FilterResult } from './types';

/**
 * Normalize a domain or URL to its registrable domain
 */
export function normalizeDomain(input: string): string {
    if (!input) return '';

    try {
        let hostname: string;
        if (input.includes('://')) {
            const url = new URL(input);
            hostname = url.hostname;
        } else if (input.includes('/')) {
            const url = new URL('https://' + input);
            hostname = url.hostname;
        } else {
            hostname = input;
        }

        // Remove www. prefix
        hostname = hostname.replace(/^www\./, '');

        // Extract registrable domain (simple heuristic)
        const parts = hostname.split('.');
        if (parts.length >= 2) {
            return parts.slice(-2).join('.');
        }

        return hostname.toLowerCase();
    } catch (e) {
        // Fallback: just clean the input
        return input
            .replace(/^https?:\/\//, '')
            .replace(/^www\./, '')
            .replace(/\/.*$/, '')
            .toLowerCase()
            .trim();
    }
}

/**
 * Parse allowlist string (CSV) into normalized domains
 */
export function parseAllowlist(allowlistStr: string): string[] {
    if (!allowlistStr) return [];

    return allowlistStr
        .split(',')
        .map((d) => normalizeDomain(d.trim()))
        .filter((d) => d.length > 0);
}

/**
 * Check if a domain is in the allowlist
 */
export function isDomainAllowed(domain: string, allowlist: string[]): boolean {
    const normalized = normalizeDomain(domain);
    return allowlist.some((allowed) => {
        const normalizedAllowed = normalizeDomain(allowed);
        return (
            normalized === normalizedAllowed ||
            normalized.endsWith('.' + normalizedAllowed)
        );
    });
}

/**
 * Enforce allowlist on choices, filtering out non-allowed domains
 */
export function enforceAllowlist(
    choices: ProductChoice[],
    allowlist: string[]
): FilterResult {
    const filtered: ProductChoice[] = [];
    const removed: Array<ProductChoice & { reason: string }> = [];

    choices.forEach((choice) => {
        const domain = choice.site_domain || normalizeDomain(choice.product_url);

        if (isDomainAllowed(domain, allowlist)) {
            filtered.push(choice);
        } else {
            removed.push({
                ...choice,
                reason: `Domain "${domain}" not in allowlist`,
            });
        }
    });

    return { filtered, removed };
}

/**
 * Validate and format allowlist input
 */
export function validateAllowlistInput(input: string): AllowlistValidation {
    const errors: string[] = [];
    const domains = parseAllowlist(input);

    if (domains.length === 0) {
        errors.push('Allowlist must contain at least one domain');
    }

    // Check for invalid characters or formats
    domains.forEach((domain) => {
        if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) {
            errors.push(`Invalid domain format: "${domain}"`);
        }
    });

    return {
        valid: errors.length === 0,
        formatted: domains.join(', '),
        domains,
        errors,
    };
}

