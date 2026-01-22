'use client';
import { useEffect, useRef } from 'react';

const useTradingViewWidget = (
    scriptUrl: string,
    config: Record<string, unknown>,
    height: number = 600
) => {
    // FIX 1: Initialize useRef with null so TypeScript knows the initial value
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Safety check: ensure ref exists
        if (!containerRef.current) return;

        // Prevent duplicate widget loads (check if script already exists)
        if (containerRef.current.querySelector("script")) return;

        // Create the widget container div specifically required by TradingView
        const widgetContainer = document.createElement("div");
        widgetContainer.className = "tradingview-widget-container__widget";
        widgetContainer.style.height = `${height}px`;
        widgetContainer.style.width = "100%";

        // Clear previous content and append the specific widget container
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(widgetContainer);

        // Create the script element
        const script = document.createElement("script");
        script.src = scriptUrl;
        script.type = "text/javascript";
        script.async = true;

        // FIX 2: Actually inject the config.
        // TradingView widgets read the settings from the script's innerHTML as a JSON string.
        script.innerHTML = JSON.stringify(config);

        // FIX 3: Fixed typo 'container' -> 'containerRef'
        containerRef.current.appendChild(script);
        containerRef.current.dataset.loaded= 'true';

        return () => {
            if (containerRef.current){
                containerRef.current.innerHTML = '';
                delete containerRef.current.dataset.loaded;
            }
        }

    }, [scriptUrl, config, height]);

    return containerRef;
}

export default useTradingViewWidget;