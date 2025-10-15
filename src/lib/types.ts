import type { SVGProps } from "react";

export type Holding = {
  id: string;
  name: string;
  ticker: string;
  quantity: number;
  price: number;
  value: number;
  change: number;
  icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
};

export type MarketNews = {
  id: string;
  source: string;
  headline: string;
  time: string;
  imageUrl: string;
  imageHint: string;
};
