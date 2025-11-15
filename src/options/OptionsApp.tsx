/**
 * Options/Settings page application - clean, professional design
 */

import { useState, useEffect } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import { useToast } from '../hooks/useToast';
import { ToastContainer } from '../components/Toast';
import {
    testAIConnection,
    getAvailableModels,
    getProviderName,
    getProviderDocsUrl,
    type AIProvider
} from '../lib/aiProvider';
import { validateAllowlistInput } from '../lib/allowlist';
import { cn } from '../lib/utils';
import { Save, TestTube, CheckCircle, Loader2, ExternalLink, Settings2, Store, Zap } from 'lucide-react';

const CURRENCY_OPTIONS = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY'];
const AI_PROVIDERS = [
    { value: 'openai' as AIProvider, label: 'OpenAI', description: 'GPT-4 and GPT-3.5 models' },
    { value: 'gemini' as AIProvider, label: 'Google Gemini', description: 'Gemini 1.5 Pro and Flash' },
] as const;
const AGENT_TYPES = [
    { value: 'content-script', label: 'Content Script', description: 'Opens product and injects helper' },
    { value: 'webhook', label: 'Webhook', description: 'Sends data to HTTP endpoint' },
] as const;

export function OptionsApp() {
    const { settings, updateSettings, loading } = useSettingsStore((state) => ({
        settings: state.settings,
        updateSettings: state.updateSettings,
        loading: state.loading,
    }));

    const { showToast } = useToast();

    const [provider, setProvider] = useState<AIProvider>('openai');
    const [apiKey, setApiKey] = useState('');
    const [model, setModel] = useState('gpt-4o');
    const [allowlist, setAllowlist] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [agentType, setAgentType] = useState<'content-script' | 'webhook'>('content-script');
    const [agentWebhook, setAgentWebhook] = useState('');

    const [testing, setTesting] = useState(false);
    const [saving, setSaving] = useState(false);
    const [allowlistError, setAllowlistError] = useState<string>('');

    // Get available models for current provider
    const availableModels = getAvailableModels(provider);

    // Load settings
    useEffect(() => {
        if (settings) {
            setProvider(settings.provider || 'openai');
            setApiKey(settings.apiKey || '');
            setModel(settings.model || 'gpt-4o');
            setAllowlist(settings.allowlist || '');
            setCurrency(settings.currency || 'USD');
            setAgentType(settings.agentType || 'content-script');
            setAgentWebhook(settings.agentWebhook || '');
        }
    }, [settings]);

    // Update model when provider changes
    useEffect(() => {
        const models = getAvailableModels(provider);
        if (models.length > 0 && !models.includes(model)) {
            setModel(models[0]);
        }
    }, [provider, model]);

    const handleTestConnection = async () => {
        if (!apiKey) {
            showToast('Please enter an API key first', 'warning');
            return;
        }

        setTesting(true);
        try {
            const result = await testAIConnection(provider, apiKey, model);
            if (result.ok) {
                showToast(`${getProviderName(provider)} connection successful!`, 'success');
            } else {
                showToast(`Connection failed: ${result.error}`, 'error');
            }
        } catch (error: any) {
            showToast(`Error: ${error.message}`, 'error');
        } finally {
            setTesting(false);
        }
    };

    const handleSave = async () => {
        // Validate allowlist
        const validation = validateAllowlistInput(allowlist);
        if (!validation.valid) {
            setAllowlistError(validation.errors[0]);
            showToast('Please fix errors before saving', 'error');
            return;
        }

        setAllowlistError('');
        setSaving(true);

        try {
            await updateSettings({
                provider,
                apiKey,
                model,
                allowlist: validation.formatted,
                currency,
                agentType,
                agentWebhook,
            });

            showToast('Settings saved successfully!', 'success');
        } catch (error: any) {
            showToast(`Failed to save: ${error.message}`, 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleAllowlistBlur = () => {
        if (allowlist.trim()) {
            const validation = validateAllowlistInput(allowlist);
            if (validation.valid) {
                setAllowlist(validation.formatted);
                setAllowlistError('');
            } else {
                setAllowlistError(validation.errors[0]);
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <div className="text-sm text-muted-foreground">Loading settings...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b bg-card">
                <div className="max-w-4xl mx-auto px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white"
                            >
                                <line x1="12" y1="2" x2="12" y2="22" />
                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold">penny.ai Settings</h1>
                            <p className="text-sm text-muted-foreground">Configure your shopping assistant</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-8 py-8">
                <div className="space-y-8">
                    {/* AI Provider Configuration */}
                    <section className="card p-6 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-50">
                                <Settings2 className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">AI Provider</h2>
                                <p className="text-sm text-muted-foreground">Configure your AI service</p>
                            </div>
                        </div>

                        <div className="separator" />

                        {/* Provider Selection */}
                        <div className="form-group">
                            <label className="label">
                                Provider <span className="text-destructive">*</span>
                            </label>
                            <div className="space-y-3">
                                {AI_PROVIDERS.map((p) => (
                                    <label key={p.value} className="flex items-start gap-3 cursor-pointer group">
                                        <input
                                            type="radio"
                                            name="provider"
                                            value={p.value}
                                            checked={provider === p.value}
                                            onChange={(e) => setProvider(e.target.value as AIProvider)}
                                            className="mt-1 h-4 w-4 text-primary"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium group-hover:text-primary transition-colors">
                                                {p.label}
                                            </div>
                                            <div className="text-sm text-muted-foreground">{p.description}</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* API Key */}
                        <div className="form-group">
                            <label className="label" htmlFor="apiKey">
                                {getProviderName(provider)} API Key <span className="text-destructive">*</span>
                            </label>
                            <input
                                id="apiKey"
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                placeholder={provider === 'openai' ? 'sk-...' : 'AIzaSy...'}
                                className="input"
                            />
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                Get your API key from{' '}
                                <a
                                    href={getProviderDocsUrl(provider)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link inline-flex items-center gap-1"
                                >
                                    {getProviderName(provider)} Dashboard
                                    <ExternalLink className="h-3 w-3" />
                                </a>
                            </p>
                        </div>

                        {/* Model */}
                        <div className="form-group">
                            <label className="label" htmlFor="model">
                                Model <span className="text-destructive">*</span>
                            </label>
                            <select
                                id="model"
                                value={model}
                                onChange={(e) => setModel(e.target.value)}
                                className="input"
                            >
                                {availableModels.map((m) => (
                                    <option key={m} value={m}>
                                        {m}
                                    </option>
                                ))}
                            </select>
                            <p className="text-xs text-muted-foreground">
                                {provider === 'openai'
                                    ? 'GPT-4o: Best quality, GPT-4o-mini: Faster & cheaper'
                                    : 'Pro: Better quality, Flash: Faster responses'}
                            </p>
                        </div>

                        {/* Test Connection */}
                        <button
                            onClick={handleTestConnection}
                            disabled={testing || !apiKey}
                            className="btn btn-secondary gap-2"
                        >
                            {testing ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Testing...
                                </>
                            ) : (
                                <>
                                    <TestTube className="h-4 w-4" />
                                    Test Connection
                                </>
                            )}
                        </button>
                    </section>

                    {/* Store Configuration */}
                    <section className="card p-6 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-50">
                                <Store className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">Store Settings</h2>
                                <p className="text-sm text-muted-foreground">Configure trusted stores and currency</p>
                            </div>
                        </div>

                        <div className="separator" />

                        {/* Allowlist */}
                        <div className="form-group">
                            <label className="label" htmlFor="allowlist">
                                Allowed Domains <span className="text-destructive">*</span>
                            </label>
                            <input
                                id="allowlist"
                                type="text"
                                value={allowlist}
                                onChange={(e) => setAllowlist(e.target.value)}
                                onBlur={handleAllowlistBlur}
                                placeholder="amazon.com, target.com, bestbuy.com"
                                className={cn('input', allowlistError && 'border-destructive')}
                            />
                            {allowlistError && (
                                <p className="text-xs text-destructive">{allowlistError}</p>
                            )}
                            <p className="text-xs text-muted-foreground">
                                Comma-separated list of trusted shopping domains
                            </p>
                        </div>

                        {/* Currency */}
                        <div className="form-group">
                            <label className="label" htmlFor="currency">Currency</label>
                            <select
                                id="currency"
                                value={currency}
                                onChange={(e) => setCurrency(e.target.value)}
                                className="input"
                            >
                                {CURRENCY_OPTIONS.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </section>

                    {/* Agent Configuration */}
                    <section className="card p-6 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-50">
                                <Zap className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">Agent Settings</h2>
                                <p className="text-sm text-muted-foreground">Configure automation triggers</p>
                            </div>
                        </div>

                        <div className="separator" />

                        {/* Agent Type */}
                        <div className="form-group">
                            <label className="label">Agent Trigger Type</label>
                            <div className="space-y-3">
                                {AGENT_TYPES.map((type) => (
                                    <label key={type.value} className="flex items-start gap-3 cursor-pointer group">
                                        <input
                                            type="radio"
                                            name="agentType"
                                            value={type.value}
                                            checked={agentType === type.value}
                                            onChange={(e) =>
                                                setAgentType(e.target.value as 'content-script' | 'webhook')
                                            }
                                            className="mt-1 h-4 w-4 text-primary"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium group-hover:text-primary transition-colors">
                                                {type.label}
                                            </div>
                                            <div className="text-sm text-muted-foreground">{type.description}</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Webhook URL */}
                        {agentType === 'webhook' && (
                            <div className="form-group">
                                <label className="label" htmlFor="webhook">
                                    Webhook URL
                                </label>
                                <input
                                    id="webhook"
                                    type="url"
                                    value={agentWebhook}
                                    onChange={(e) => setAgentWebhook(e.target.value)}
                                    placeholder="https://your-server.com/webhook"
                                    className="input"
                                />
                                <p className="text-xs text-muted-foreground">
                                    HTTP endpoint to receive product data via POST
                                </p>
                            </div>
                        )}
                    </section>

                    {/* Actions */}
                    <div className="flex gap-4">
                        <button
                            onClick={handleSave}
                            disabled={saving || !apiKey || !allowlist}
                            className="btn btn-primary flex-1 gap-2"
                        >
                            {saving ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save className="h-4 w-4" />
                                    Save Settings
                                </>
                            )}
                        </button>
                    </div>

                    {/* Info Card */}
                    <div className="card p-4 bg-blue-50 border-blue-200">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                            <div className="space-y-2">
                                <p className="text-sm font-semibold text-blue-900">Privacy & Security</p>
                                <ul className="text-sm text-blue-800 space-y-1">
                                    <li>• API keys are stored locally in your browser</li>
                                    <li>• No data is sent to penny.ai servers</li>
                                    <li>• Your shopping queries go directly to your chosen AI provider</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ToastContainer />
        </div>
    );
}
