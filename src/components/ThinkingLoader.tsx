/**
 * Dynamic thinking/analyzing loader with cycling text and animated icon
 * Similar to ChatGPT and Claude interfaces
 */

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const THINKING_STATES = [
    'Thinking',
    'Analyzing',
    'Searching',
    'Processing',
    'Understanding',
];

export function ThinkingLoader() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsVisible(false);
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % THINKING_STATES.length);
                setIsVisible(true);
            }, 150); // Quick fade between states
        }, 1500); // Change text every 1.5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-3">
            <div className="thinking-icon">
                <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <span
                className={`text-sm text-foreground font-medium transition-opacity duration-150 ${isVisible ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                {THINKING_STATES[currentIndex]}
                <span className="thinking-ellipsis">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                </span>
            </span>
        </div>
    );
}

