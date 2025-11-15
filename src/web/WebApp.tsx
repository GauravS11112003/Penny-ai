/**
 * Main Web App Component with routing
 */

import { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { ChatPage } from './pages/ChatPage';
import { SettingsPage } from './pages/SettingsPage';

type Page = 'landing' | 'chat' | 'settings';

export function WebApp() {
    const [currentPage, setCurrentPage] = useState<Page>(() => {
        // Check URL hash for initial page
        const hash = window.location.hash.slice(1);
        if (hash === 'chat' || hash === 'settings') return hash;
        return 'landing';
    });

    // Simple routing - update hash when page changes
    const navigateTo = (page: Page) => {
        setCurrentPage(page);
        window.location.hash = page === 'landing' ? '' : page;
    };

    // Render current page
    switch (currentPage) {
        case 'chat':
            return <ChatPage onNavigate={navigateTo} />;
        case 'settings':
            return <SettingsPage onNavigate={navigateTo} />;
        default:
            return <LandingPage onNavigate={navigateTo} />;
    }
}

