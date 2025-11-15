/**
 * JSON Schema definition and validation for Gemini API responses
 */

import type { ValidationResult } from './types';

export const RESULT_SCHEMA = {
    type: 'object',
    required: ['query_interpreted', 'query_type', 'currency'],
    properties: {
        query_interpreted: {
            type: 'string',
            minLength: 1,
        },
        query_type: {
            type: 'string',
            enum: ['single_product', 'project', 'shopping_list'],
        },
        currency: {
            type: 'string',
            minLength: 1,
        },
        choices: {
            type: 'array',
            items: {
                type: 'object',
                required: [
                    'title',
                    'site_domain',
                    'product_url',
                    'estimated_price',
                    'availability',
                    'quality_notes',
                    'rationale',
                    'score',
                ],
                properties: {
                    title: { type: 'string', minLength: 1 },
                    site_domain: { type: 'string', minLength: 1 },
                    product_url: { type: 'string', minLength: 1 },
                    estimated_price: { type: 'number', minimum: 0 },
                    availability: { type: 'string', enum: ['In Stock', 'Limited Stock'] },
                    description: { type: 'string' },
                    quality_notes: { type: 'string' },
                    rationale: { type: 'string' },
                    score: { type: 'number', minimum: 0, maximum: 1 },
                },
            },
        },
        project_categories: {
            type: 'array',
            items: {
                type: 'object',
                required: ['category_name', 'category_description', 'items'],
                properties: {
                    category_name: { type: 'string', minLength: 1 },
                    category_description: { type: 'string' },
                    items: {
                        type: 'array',
                        items: {
                            type: 'object',
                            required: [
                                'title',
                                'site_domain',
                                'product_url',
                                'estimated_price',
                                'availability',
                                'quality_notes',
                                'rationale',
                                'score',
                            ],
                            properties: {
                                title: { type: 'string', minLength: 1 },
                                site_domain: { type: 'string', minLength: 1 },
                                product_url: { type: 'string', minLength: 1 },
                                estimated_price: { type: 'number', minimum: 0 },
                                availability: { type: 'string', enum: ['In Stock', 'Limited Stock'] },
                                description: { type: 'string' },
                                quality_notes: { type: 'string' },
                                rationale: { type: 'string' },
                                score: { type: 'number', minimum: 0, maximum: 1 },
                            },
                        },
                    },
                },
            },
        },
        project_description: {
            type: 'string',
        },
        why_ranked_this_way: {
            type: 'string',
        },
    },
} as const;

/**
 * Validate a value against a schema
 * (Currently unused but kept for potential future detailed validation)
 */
export function validateValue(value: any, schema: any, path: string = 'root'): ValidationResult {
    const errors: string[] = [];

    // Type validation
    if (schema.type) {
        const actualType = Array.isArray(value) ? 'array' : typeof value;
        if (actualType !== schema.type && !(value === null && schema.nullable)) {
            errors.push(`${path}: expected type ${schema.type}, got ${actualType}`);
            return { valid: false, errors };
        }
    }

    // String validations
    if (schema.type === 'string') {
        if (schema.minLength !== undefined && value.length < schema.minLength) {
            errors.push(
                `${path}: string length ${value.length} is less than minimum ${schema.minLength}`
            );
        }
        if (schema.maxLength !== undefined && value.length > schema.maxLength) {
            errors.push(
                `${path}: string length ${value.length} exceeds maximum ${schema.maxLength}`
            );
        }
    }

    // Number validations
    if (schema.type === 'number') {
        if (schema.minimum !== undefined && value < schema.minimum) {
            errors.push(`${path}: value ${value} is less than minimum ${schema.minimum}`);
        }
        if (schema.maximum !== undefined && value > schema.maximum) {
            errors.push(`${path}: value ${value} exceeds maximum ${schema.maximum}`);
        }
    }

    // Array validations
    if (schema.type === 'array') {
        if (schema.minItems !== undefined && value.length < schema.minItems) {
            errors.push(
                `${path}: array length ${value.length} is less than minimum ${schema.minItems}`
            );
        }
        if (schema.maxItems !== undefined && value.length > schema.maxItems) {
            errors.push(
                `${path}: array length ${value.length} exceeds maximum ${schema.maxItems}`
            );
        }
        if (schema.items) {
            value.forEach((item: any, index: number) => {
                const result = validateValue(item, schema.items, `${path}[${index}]`);
                errors.push(...result.errors);
            });
        }
    }

    // Object validations
    if (schema.type === 'object') {
        // Check required properties
        if (schema.required) {
            schema.required.forEach((prop: string) => {
                if (!(prop in value)) {
                    errors.push(`${path}: missing required property "${prop}"`);
                }
            });
        }

        // Validate properties
        if (schema.properties) {
            Object.keys(schema.properties).forEach((prop) => {
                if (prop in value) {
                    const result = validateValue(
                        value[prop],
                        schema.properties[prop],
                        `${path}.${prop}`
                    );
                    errors.push(...result.errors);
                }
            });
        }
    }

    return { valid: errors.length === 0, errors };
}

/**
 * Validate a result object against the RESULT_SCHEMA
 */
export function validateResult(json: any): ValidationResult {
    if (!json || typeof json !== 'object') {
        return {
            valid: false,
            errors: ['Result must be an object'],
        };
    }

    // Custom validation for project mode
    // Either choices OR project_categories must be present (not both required)
    const hasChoices = Array.isArray(json.choices) && json.choices.length > 0;
    const hasProjectCategories = Array.isArray(json.project_categories) && json.project_categories.length > 0;

    if (!hasChoices && !hasProjectCategories) {
        return {
            valid: false,
            errors: ['Result must have either choices or project_categories'],
        };
    }

    // Validate required fields
    if (!json.query_interpreted) {
        return { valid: false, errors: ['Missing required field: query_interpreted'] };
    }
    if (!json.query_type) {
        return { valid: false, errors: ['Missing required field: query_type'] };
    }
    if (!json.currency) {
        return { valid: false, errors: ['Missing required field: currency'] };
    }

    // Validate query_type enum
    const validTypes = ['single_product', 'project', 'shopping_list'];
    if (!validTypes.includes(json.query_type)) {
        return { valid: false, errors: [`Invalid query_type: ${json.query_type}. Must be one of: ${validTypes.join(', ')}`] };
    }

    // Basic validation passed
    return { valid: true, errors: [] };
}

/**
 * Get the Gemini API schema format for generationConfig
 */
export function getGeminiSchema() {
    return {
        type: 'object',
        properties: {
            query_interpreted: { type: 'string' },
            query_type: { type: 'string', enum: ['single_product', 'project', 'shopping_list'] },
            currency: { type: 'string' },
            choices: {
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        title: { type: 'string' },
                        site_domain: { type: 'string' },
                        product_url: { type: 'string' },
                        estimated_price: { type: 'number' },
                        availability: { type: 'string' },
                        description: { type: 'string' },
                        quality_notes: { type: 'string' },
                        rationale: { type: 'string' },
                        score: { type: 'number' },
                    },
                    required: [
                        'title',
                        'site_domain',
                        'product_url',
                        'estimated_price',
                        'availability',
                        'quality_notes',
                        'rationale',
                        'score',
                    ],
                },
            },
            project_categories: {
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        category_name: { type: 'string' },
                        category_description: { type: 'string' },
                        items: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    title: { type: 'string' },
                                    site_domain: { type: 'string' },
                                    product_url: { type: 'string' },
                                    estimated_price: { type: 'number' },
                                    availability: { type: 'string' },
                                    description: { type: 'string' },
                                    quality_notes: { type: 'string' },
                                    rationale: { type: 'string' },
                                    score: { type: 'number' },
                                },
                                required: [
                                    'title',
                                    'site_domain',
                                    'product_url',
                                    'estimated_price',
                                    'availability',
                                    'quality_notes',
                                    'rationale',
                                    'score',
                                ],
                            },
                        },
                    },
                    required: ['category_name', 'category_description', 'items'],
                },
            },
            project_description: { type: 'string' },
            why_ranked_this_way: { type: 'string' },
        },
        required: ['query_interpreted', 'query_type', 'currency'],
    };
}

