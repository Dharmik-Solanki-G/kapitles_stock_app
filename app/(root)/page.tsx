import { Button } from "@/components/ui/button";
import TradingViewWidget from "@/components/TradingViewWidget";
import {
    HEATMAP_WIDGET_CONFIG,
    MARKET_OVERVIEW_WIDGET_CONFIG,
    TOP_STORIES_WIDGET_CONFIG
} from "@/lib/constants";

export default function Home() {
    const scriptUrl = 'https://s3.tradingview.com/external-embedding/embed-widget-';

    return (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-screen bg-black px-6 py-8 home-section">
            {/* --- TOP ROW --- */}

            {/* Top Left: Market Overview (Takes 1 column) */}
            <div className="lg:col-span-1 h-[600px] rounded-2xl overflow-hidden ">
                <TradingViewWidget
                    title="Market Overview"
                    scriptUrl={`${scriptUrl}market-overview.js`}
                    config={MARKET_OVERVIEW_WIDGET_CONFIG}
                    className="custom-chart"
                    height={600}
                />
            </div>

            {/* Top Right: Stock Heatmap (Takes 2 columns) */}
            <div className="lg:col-span-2 h-[600px] rounded-2xl overflow-hidden ">
                <TradingViewWidget
                    title="Stock Heatmap"
                    scriptUrl={`${scriptUrl}stock-heatmap.js`}
                    config={HEATMAP_WIDGET_CONFIG}
                    height={600}
                />
            </div>

            {/* --- BOTTOM ROW --- */}

            {/* Bottom Left: Top Stories (Takes 1 column) */}
            <div className="lg:col-span-1 h-[600px] rounded-2xl overflow-hidden ">
                <TradingViewWidget
                    title="Top Stories"
                    scriptUrl={`${scriptUrl}timeline.js`}
                    config={TOP_STORIES_WIDGET_CONFIG}
                    className="custom-chart"
                    height={600}
                />
            </div>

            {/* Bottom Right: Market Quotes (Takes 2 columns) */}
            <div className="lg:col-span-2 h-[600px] rounded-2xl overflow-hidden ">
                <TradingViewWidget
                    title="Market Quotes"
                    scriptUrl={`${scriptUrl}market-quotes.js`}
                    // Note: Ensure you have a specific config for quotes, otherwise this reuses the overview config
                    config={MARKET_OVERVIEW_WIDGET_CONFIG}
                    height={600}
                />
            </div>

        </div>
    )
}