import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Holding } from "@/lib/types";
import { AppleIcon, BitcoinIcon, EthereumIcon, TeslaIcon } from "../icons";

const holdings: Holding[] = [
  {
    id: "1",
    name: "Bitcoin",
    ticker: "BTC",
    quantity: 2.5,
    price: 68050.5,
    value: 170126.25,
    change: 2.5,
    icon: BitcoinIcon,
  },
  {
    id: "2",
    name: "Ethereum",
    ticker: "ETH",
    quantity: 50,
    price: 3550.75,
    value: 177537.5,
    change: -1.2,
    icon: EthereumIcon,
  },
  {
    id: "3",
    name: "Apple Inc.",
    ticker: "AAPL",
    quantity: 100,
    price: 215.04,
    value: 21504.0,
    change: 3.1,
    icon: AppleIcon,
  },
  {
    id: "4",
    name: "Tesla Inc.",
    ticker: "TSLA",
    quantity: 75,
    price: 180.29,
    value: 13521.75,
    change: 0.5,
    icon: TeslaIcon,
  },
];

export default function PortfolioTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Assets</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Holdings</TableHead>
              <TableHead className="text-right">24h Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {holdings.map((holding) => (
              <TableRow key={holding.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                        <holding.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-medium">{holding.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {holding.ticker}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-medium">
                  ${holding.price.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <div>
                    <div className="font-medium">${holding.value.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">
                      {holding.quantity} {holding.ticker}
                    </div>
                  </div>
                </TableCell>
                <TableCell
                  className={`text-right font-medium ${
                    holding.change >= 0 ? "text-primary" : "text-destructive"
                  }`}
                >
                  {holding.change >= 0 ? "+" : ""}
                  {holding.change}%
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
