/**
 * Chat input component - ChatGPT/Claude style interface
 */

import { useState, FormEvent, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { cn } from '../lib/utils';

interface ChatInputProps {
    onSubmit: (query: string) => void;
    disabled?: boolean;
    placeholder?: string;
}

const EXAMPLE_QUERIES = [
    'Budget wireless earbuds with good battery',
    'Ergonomic office chair under $200',
    'Reliable gaming mouse for FPS games',
];

export function ChatInput({ onSubmit, disabled, placeholder }: ChatInputProps) {
    const [input, setInput] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [input]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (trimmed && !disabled) {
            onSubmit(trimmed);
            setInput('');
        }
    };

    const handleExampleClick = (query: string) => {
        if (!disabled) {
            setInput(query);
            textareaRef.current?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="space-y-3">
            {/* Example queries */}
            {input.length === 0 && (
                <div className="flex flex-wrap gap-2">
                    {EXAMPLE_QUERIES.map((query) => (
                        <button
                            key={query}
                            onClick={() => handleExampleClick(query)}
                            disabled={disabled}
                            className="example-chip"
                        >
                            {query}
                        </button>
                    ))}
                </div>
            )}

            {/* Input form */}
            <form onSubmit={handleSubmit} className="relative">
                <div className={cn(
                    "flex items-end gap-2 rounded-xl border bg-background p-2",
                    "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
                    disabled && "opacity-50"
                )}>
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder || 'What are you shopping for?'}
                        disabled={disabled}
                        rows={1}
                        className={cn(
                            "flex-1 resize-none bg-transparent px-3 py-2.5 text-sm",
                            "placeholder:text-muted-foreground",
                            "focus:outline-none",
                            "max-h-32 overflow-y-auto custom-scrollbar"
                        )}
                    />
                    <button
                        type="submit"
                        disabled={disabled || !input.trim()}
                        className={cn(
                            "btn btn-primary btn-icon flex-shrink-0",
                            !input.trim() && "opacity-50"
                        )}
                        title="Send message"
                    >
                        <Send className="h-4 w-4" />
                    </button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground text-center">
                    Press Enter to send, Shift + Enter for new line
                </p>
            </form>
        </div>
    );
}
