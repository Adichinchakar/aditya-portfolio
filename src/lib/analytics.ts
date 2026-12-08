// src/lib/analytics.ts

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", eventName, eventParams);
    }
};
