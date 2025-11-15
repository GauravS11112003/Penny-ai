/**
 * Loading dots animation
 */

import React from 'react';

export function LoadingDots() {
    return (
        <div className="loading-dots">
            <div className="loading-dot" style={{ '--dot-index': 0 } as React.CSSProperties} />
            <div className="loading-dot" style={{ '--dot-index': 1 } as React.CSSProperties} />
            <div className="loading-dot" style={{ '--dot-index': 2 } as React.CSSProperties} />
        </div>
    );
}

