/**
 * Landing Page - Professional SaaS-style homepage
 */

import { Sparkles, Zap, Target, Shield, TrendingUp, MessageSquare, ArrowRight, Chrome } from 'lucide-react';

interface LandingPageProps {
    onNavigate: (page: 'landing' | 'chat' | 'settings') => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                                <svg
                                    width="20"
                                    height="20"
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
                            <span className="text-xl font-semibold">penny.ai</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => onNavigate('chat')}
                                className="btn btn-ghost"
                            >
                                Try Chat
                            </button>
                            <button
                                onClick={() => onNavigate('chat')}
                                className="btn btn-primary gap-2"
                            >
                                Get Started
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 py-24 sm:py-32">
                    <div className="text-center space-y-8 max-w-3xl mx-auto">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200">
                            <Sparkles className="h-4 w-4 text-primary-600" />
                            <span className="text-sm font-medium text-primary-700">
                                AI-Powered Shopping Assistant
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
                            Your intelligent
                            <br />
                            <span className="text-primary">shopping companion</span>
                        </h1>

                        {/* Subheading */}
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Get AI-powered product recommendations from trusted stores.
                            Save time, save money, shop smarter.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button
                                onClick={() => onNavigate('chat')}
                                className="btn btn-primary btn-lg gap-2 min-w-[200px]"
                            >
                                <MessageSquare className="h-5 w-5" />
                                Start Shopping
                            </button>
                            <a
                                href="https://chrome.google.com/webstore"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline btn-lg gap-2 min-w-[200px]"
                            >
                                <Chrome className="h-5 w-5" />
                                Add to Chrome
                            </a>
                        </div>

                        {/* Trust Badge */}
                        <p className="text-sm text-muted-foreground">
                            <Shield className="inline h-4 w-4 mr-1" />
                            Privacy-first • No data collection • Your API key stays local
                        </p>
                    </div>
                </div>

                {/* Background decoration */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary-100/20 blur-3xl" />
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold">
                            Why choose penny.ai?
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Combining artificial intelligence with smart shopping to deliver the best results
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="card p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                                <Sparkles className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold">AI-Powered</h3>
                            <p className="text-muted-foreground">
                                Uses advanced AI models (GPT-4, Gemini) to understand your needs and find the perfect products.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="card p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                                <Zap className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Lightning Fast</h3>
                            <p className="text-muted-foreground">
                                Get instant recommendations without browsing dozens of sites. Save hours of research time.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="card p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                                <Target className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Smart Matching</h3>
                            <p className="text-muted-foreground">
                                Quality-focused recommendations that match your needs and budget perfectly.
                            </p>
                        </div>

                        {/* Feature 4 */}
                        <div className="card p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                                <Shield className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Privacy First</h3>
                            <p className="text-muted-foreground">
                                Your API key and data stay on your device. No tracking, no data collection.
                            </p>
                        </div>

                        {/* Feature 5 */}
                        <div className="card p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                                <TrendingUp className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Best Prices</h3>
                            <p className="text-muted-foreground">
                                Compare prices across your trusted stores to always get the best deal.
                            </p>
                        </div>

                        {/* Feature 6 */}
                        <div className="card p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50">
                                <MessageSquare className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Natural Chat</h3>
                            <p className="text-muted-foreground">
                                Just ask in plain English. No complicated searches or filters needed.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold">
                            How it works
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Three simple steps to smarter shopping
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center space-y-4">
                            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mx-auto">
                                1
                            </div>
                            <h3 className="text-xl font-semibold">Ask a Question</h3>
                            <p className="text-muted-foreground">
                                Describe what you're looking for in natural language, just like talking to a friend.
                            </p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mx-auto">
                                2
                            </div>
                            <h3 className="text-xl font-semibold">AI Finds Products</h3>
                            <p className="text-muted-foreground">
                                Our AI searches trusted stores and analyzes products to find the best matches.
                            </p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mx-auto">
                                3
                            </div>
                            <h3 className="text-xl font-semibold">Choose & Buy</h3>
                            <p className="text-muted-foreground">
                                Review quality-ranked recommendations and click to purchase from the store.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary text-primary-foreground">
                <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
                    <h2 className="text-4xl sm:text-5xl font-bold">
                        Ready to shop smarter?
                    </h2>
                    <p className="text-xl opacity-90">
                        Join thousands of smart shoppers using penny.ai
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => onNavigate('chat')}
                            className="btn bg-white text-primary hover:bg-white/90 btn-lg gap-2 min-w-[200px]"
                        >
                            Try It Free
                            <ArrowRight className="h-5 w-5" />
                        </button>
                        <a
                            href="https://chrome.google.com/webstore"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline border-white text-white hover:bg-white/10 btn-lg gap-2 min-w-[200px]"
                        >
                            <Chrome className="h-5 w-5" />
                            Get Extension
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                                <svg
                                    width="20"
                                    height="20"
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
                            <span className="font-semibold">penny.ai</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            © 2024 penny.ai. Your intelligent shopping companion.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <button onClick={() => onNavigate('settings')} className="link">
                                Settings
                            </button>
                            <a href="#" className="link">Privacy</a>
                            <a href="#" className="link">Terms</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

