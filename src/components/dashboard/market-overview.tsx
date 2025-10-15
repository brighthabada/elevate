import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { MarketNews } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import AiRecommendationForm from "./ai-recommendation-form";


const newsData: MarketNews[] = [
  {
    id: "1",
    source: "Bloomberg",
    headline: "Tech Stocks Rally on Positive Inflation Report",
    time: "2h ago",
    imageUrl: PlaceHolderImages.find(p => p.id === 'market-news-1')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'market-news-1')?.imageHint || ''
  },
  {
    id: "2",
    source: "Reuters",
    headline: "Federal Reserve signals potential rate cuts by year-end",
    time: "4h ago",
    imageUrl: PlaceHolderImages.find(p => p.id === 'market-news-2')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'market-news-2')?.imageHint || ''
  },
  {
    id: "3",
    source: "WSJ",
    headline: "Crude oil prices surge amid geopolitical tensions",
    time: "5h ago",
    imageUrl: PlaceHolderImages.find(p => p.id === 'market-news-3')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(p => p.id === 'market-news-3')?.imageHint || ''
  },
];

const userPortfolioForAI = `
- 2.5 BTC (Bitcoin)
- 50 ETH (Ethereum)
- 100 shares of AAPL (Apple Inc.)
- 75 shares of TSLA (Tesla Inc.)
- Risk Tolerance: Medium-High
`;

const marketTrendsForAI = newsData.map(n => `- ${n.headline} (${n.source})`).join('\n');

export default function MarketOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Market Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-4 font-semibold">Latest News</h3>
          <div className="space-y-4">
            {newsData.map((item, index) => (
              <>
                <div key={item.id} className="flex gap-4">
                  {item.imageUrl &&
                    <Image
                        src={item.imageUrl}
                        alt={item.headline}
                        width={80}
                        height={60}
                        className="rounded-md object-cover"
                        data-ai-hint={item.imageHint}
                    />
                  }
                  <div>
                    <p className="text-sm font-medium leading-tight">{item.headline}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.source} &middot; {item.time}
                    </p>
                  </div>
                </div>
                {index < newsData.length -1 && <Separator/>}
              </>
            ))}
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="mb-4 font-semibold">AI-Powered Insights</h3>
          <AiRecommendationForm userPortfolio={userPortfolioForAI} marketTrends={marketTrendsForAI} />
        </div>
      </CardContent>
    </Card>
  );
}
