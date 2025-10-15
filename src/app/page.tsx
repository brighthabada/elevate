import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronDown } from "lucide-react";
import { LogoIcon } from "@/components/icons";
import Link from "next/link";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const chartData = [
  { value: 453.53 },
  { value: 800 },
  { value: 600 },
  { value: 1200 },
  { value: 900 },
  { value: 1800 },
  { value: 2633.25 },
];


export default function Home() {
  const avatar1 = PlaceHolderImages.find(p => p.id === 'user-avatar-1');
  const avatar2 = PlaceHolderImages.find(p => p.id === 'user-avatar-2');
  const avatar3 = PlaceHolderImages.find(p => p.id === 'user-avatar-3');

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground font-body">
      <div
        className="absolute inset-0 -z-10 h-full w-full bg-cover bg-center"
        style={{
          backgroundImage: 'radial-gradient(circle at top, hsl(236, 80%, 30%, 0.5), transparent 40%), radial-gradient(circle at bottom left, hsl(260, 80%, 40%, 0.4), transparent 50%), radial-gradient(circle at bottom right, hsl(236, 65%, 20%, 0.5), transparent 50%)',
        }}
      ></div>

      <header className="sticky top-0 z-50 flex h-20 items-center justify-between px-8 backdrop-blur-sm">
        <Link href="#" className="flex items-center gap-2">
          <LogoIcon className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold font-headline text-foreground">equitum</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#" className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
            About us <ChevronDown className="h-4 w-4" />
          </Link>
          <Link href="#" className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
            Services <ChevronDown className="h-4 w-4" />
          </Link>
          <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Pricing</Link>
          <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Resources</Link>
        </nav>
        <Button variant="outline" className="rounded-full border-foreground/20 bg-foreground/5 shadow-lg shadow-primary/10 backdrop-blur-lg hover:bg-foreground/10">Get started</Button>
      </header>

      <main className="container mx-auto flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="flex flex-col justify-center text-center lg:text-left">
            <h1 className="font-headline text-5xl font-bold tracking-tighter md:text-7xl">
              We're here to help you achieve <span className="text-primary">financial success</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground mx-auto lg:mx-0">
              Let's talk about money. Your money. And making more of it. Welcome to equitum, where the power of investing is a privilege everyone can afford and enjoy.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button size="lg" className="w-full rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto">
                Open an account
              </Button>
              <Button size="lg" variant="ghost" className="w-full rounded-full group sm:w-auto">
                How it works <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
          
          <div className="relative grid grid-cols-2 grid-rows-3 gap-4">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 via-blue-900/20 to-transparent rounded-2xl -z-10 blur-2xl"></div>
            
            <Card className="col-span-1 row-span-1 bg-card/50 backdrop-blur-lg">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total market size</p>
                <p className="text-3xl font-bold font-headline mt-1">$42.74B</p>
                <p className="text-xs text-muted-foreground mt-2">Updated on Jan 23, 2023</p>
              </CardContent>
            </Card>

            <Card className="col-span-2 row-span-2 bg-card/50 backdrop-blur-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-3xl font-bold font-headline">$3,852.75</p>
                  <p className="text-sm text-primary">+25.42%</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">...</Button>
              </div>
              <div className="h-40 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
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
            </Card>

            <Card className="col-span-1 row-span-1 bg-white shadow-2xl shadow-black/50 translate-x-[-15%] translate-y-[-25%] z-10">
              <CardContent className="p-4 text-black">
                <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-600">Total available</p>
                    <div className="flex -space-x-2">
                      {avatar1 && <Image src={avatar1.imageUrl} data-ai-hint={avatar1.imageHint} alt="user" width={24} height={24} className="rounded-full border-2 border-white"/>}
                      {avatar2 && <Image src={avatar2.imageUrl} data-ai-hint={avatar2.imageHint} alt="user" width={24} height={24} className="rounded-full border-2 border-white"/>}
                      {avatar3 && <Image src={avatar3.imageUrl} data-ai-hint={avatar3.imageHint} alt="user" width={24} height={24} className="rounded-full border-2 border-white"/>}
                    </div>
                </div>
                <p className="text-3xl font-bold font-headline mt-1">$26.35B</p>
                <p className="text-xs text-gray-600 mt-2">Updated on Jan 23, 2023</p>
              </CardContent>
            </Card>

            <Card className="col-span-1 row-start-3 bg-card/50 backdrop-blur-lg">
                <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">By Joana Fitzroy - Jan 23, 2023</p>
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8 rounded-full">...</Button>
                </CardContent>
            </Card>

            <Card className="col-start-2 row-start-1 bg-white text-black p-3">
              <div className="flex items-center">
                <span className="text-sm font-medium flex-1">Invest <span className="text-gray-400">USD, EUR, UAH</span></span>
                <Button size="sm" className="rounded-full bg-gray-900 text-white hover:bg-gray-700">Start <ArrowRight className="ml-1 h-4 w-4"/></Button>
              </div>
            </Card>

            <Card className="col-start-2 row-start-3 bg-transparent border-none shadow-none">
              <CardContent className="p-4">
                  <p className="text-lg font-medium">Better investments with equitum.</p>
              </CardContent>
            </Card>

          </div>
        </div>
      </main>
    </div>
  );
}
