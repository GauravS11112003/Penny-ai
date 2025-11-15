/**
 * Setup notice component when extension is not configured
 */

import { Settings } from 'lucide-react';

interface SetupNoticeProps {
    onOpenSettings: () => void;
}

export function SetupNotice({ onOpenSettings }: SetupNoticeProps) {
    return (
        <div className="flex items-center justify-center min-h-[500px] p-8">
            <div className="text-center space-y-6 max-w-md">
                <div className="flex justify-center">
                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-muted">
                        <Settings className="h-8 w-8 text-muted-foreground" />
                    </div>
                </div>
                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold">Setup Required</h2>
                    <p className="text-muted-foreground">
                        Configure your AI provider and trusted stores to start finding the best products.
                    </p>
                </div>
                <div className="card p-4 bg-muted/50 text-left space-y-2">
                    <p className="text-sm font-medium">You'll need to:</p>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                        <li>Add your AI API key (OpenAI or Gemini)</li>
                        <li>Configure trusted shopping domains</li>
                        <li>Select your preferred currency</li>
                    </ul>
                </div>
                <button onClick={onOpenSettings} className="btn btn-primary">
                    <Settings className="h-4 w-4" />
                    Open Settings
                </button>
            </div>
        </div>
    );
}
