"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";

const chartData = [
  { date: "2023-01-01", value: 150 },
  { date: "2023-02-01", value: 155 },
  { date: "2023-03-01", value: 165 },
  { date: "2023-04-01", value: 160 },
  { date: "2023-05-01", value: 170 },
  { date: "2023-06-01", value: 180 },
  { date: "2023-07-01", value: 185 },
  { date: "2023-08-01", value: 175 },
  { date: "2023-09-01", value: 180 },
  { date: "2023-10-01", value: 190 },
  { date: "2023-11-01", value: 200 },
  { date: "2023-12-01", value: 210 },
];

export default function StockChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline text-2xl">AAPL</CardTitle>
                <CardDescription>Apple Inc.</CardDescription>
            </div>
            <div className="text-right">
                <p className="text-2xl font-bold font-headline">$215.04</p>
                <p className="text-sm text-primary font-semibold">+3.10 (1.46%) Today</p>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis 
                dataKey="date" 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                tickLine={false}
                axisLine={false}
                tickFormatter={(str) => new Date(str).toLocaleString('default', { month: 'short' })}
              />
              <YAxis 
                orientation="right"
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `$${val}`}
              />
              <Tooltip
                contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                }}
                labelStyle={{
                    color: 'hsl(var(--foreground))'
                }}
                itemStyle={{
                    color: 'hsl(var(--primary))'
                }}
              />
              <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex justify-center gap-2">
            {['1D', '1W', '1M', '1Y', 'ALL'].map((range) => (
                <Button key={range} variant={range === '1Y' ? 'secondary' : 'ghost'} size="sm">
                    {range}
                </Button>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
