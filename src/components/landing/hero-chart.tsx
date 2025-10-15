'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';

const chartData = [
  { value: 453.53 },
  { value: 800 },
  { value: 600 },
  { value: 1200 },
  { value: 900 },
  { value: 1800 },
  { value: 2633.25 },
];

export default function HeroChart() {
  return (
    <>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-3xl font-bold font-headline">$3,852.75</p>
          <p className="text-sm text-primary">+25.42%</p>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          ...
        </Button>
      </div>
      <div className="h-40 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Tooltip
              cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 1, strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Area type="monotone" dataKey="value" stroke="hsl(var(--chart-2))" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-1 text-xs text-muted-foreground mt-2">
        {['1D', '1W', '1M', '6M', '1Y', '5Y', 'max'].map((range) => (
          <Button key={range} variant={range === '1Y' ? 'secondary' : 'ghost'} size="sm" className="h-7 px-2 rounded-full">
            {range}
          </Button>
        ))}
      </div>
    </>
  );
}
