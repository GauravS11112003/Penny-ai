/**
 * Chat message component - clean, professional style
 */
import type { ChatMessage as ChatMessageType } from '../store/chatStore';
import { ThinkingLoader } from './ThinkingLoader';
import { ProductCard } from './ProductCard';
import { ProjectView } from './ProjectView';
import { cn } from '../lib/utils';

interface ChatMessageProps {
    message: ChatMessageType;
    isLoading?: boolean;
}

export function ChatMessage({ message, isLoading }: ChatMessageProps) {
    const isUser = message.role === 'user';

    if (isLoading) {
        return (
            <div className="flex message-assistant animate-message-in">
                <div className="message-bubble">
                    <ThinkingLoader />
                </div>
            </div>
        );
    }

    // Product results message
    if (message.metadata) {
        const queryType = message.metadata.query_type;

        // PROJECT MODE - Shopping list with categories
        if (queryType === 'project' && message.metadata.project_categories) {
            return (
                <div className="flex flex-col gap-4 w-full animate-message-in">
                    <ProjectView metadata={message.metadata} />
                </div>
            );
        }

        // SINGLE PRODUCT or SHOPPING LIST MODE - Regular product list
        if (message.products && message.products.length > 0) {
            return (
                <div className="flex flex-col gap-4 w-full animate-message-in">
                    <div className="px-1">
                        <p className="text-sm text-muted-foreground">
                            {queryType === 'shopping_list' && (
                                <span>Found options for your list: </span>
                            )}
                            {queryType === 'single_product' && (
                                <>
                                    Found <span className="font-semibold text-foreground">{message.products.length}</span>{' '}
                                    {message.products.length === 1 ? 'option' : 'options'} for{' '}
                                </>
                            )}
                            <span className="font-medium text-foreground italic">"{message.metadata.query_interpreted}"</span>
                        </p>
                    </div>

                    <div className="space-y-3">
                        {message.products.map((product, index) => (
                            <ProductCard
                                key={`${product.product_url}-${index}`}
                                choice={product}
                                rank={index + 1}
                                totalChoices={message.products!.length}
                                metadata={message.metadata!}
                                style={{
                                    animationDelay: `${index * 50}ms`,
                                }}
                            />
                        ))}
                    </div>

                    {message.products.length > 1 && message.metadata.why_ranked_this_way && (
                        <div className="card p-4 bg-blue-50 border-blue-200 animate-fade-in" style={{
                            animationDelay: `${message.products.length * 50}ms`,
                        }}>
                            <p className="text-sm text-blue-900">
                                <span className="font-semibold">Ranking: </span>
                                {message.metadata.why_ranked_this_way}
                            </p>
                        </div>
                    )}
                </div>
            );
        }
    }

    // Regular text message
    return (
        <div className={cn('flex animate-message-in', isUser ? 'message-user' : 'message-assistant')}>
            <div className="message-bubble">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
        </div>
    );
}
