/**
 * Toast notification component
 */
import { useToast } from '../hooks/useToast';
import { cn } from '../lib/utils';
import { CheckCircle2, XCircle, Info, AlertCircle, X } from 'lucide-react';

export function ToastContainer() {
    const { toasts, removeToast } = useToast();

    const getIcon = (type: string) => {
        switch (type) {
            case 'success':
                return <CheckCircle2 className="h-5 w-5 text-green-600" />;
            case 'error':
                return <XCircle className="h-5 w-5 text-red-600" />;
            case 'warning':
                return <AlertCircle className="h-5 w-5 text-amber-600" />;
            case 'info':
                return <Info className="h-5 w-5 text-blue-600" />;
            default:
                return <Info className="h-5 w-5" />;
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={cn(
                        'toast-item',
                        `toast-${toast.type}`,
                        'flex items-start gap-3 p-4 cursor-pointer'
                    )}
                    onClick={() => removeToast(toast.id)}
                >
                    <div className="flex-shrink-0">
                        {getIcon(toast.type)}
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{toast.message}</p>
                    </div>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            removeToast(toast.id);
                        }}
                        className="flex-shrink-0 text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
