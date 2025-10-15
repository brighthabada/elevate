import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export default function DashboardHeader() {
  return (
    <div>
      <h2 className="text-3xl font-bold font-headline text-foreground">
        Welcome back, John
      </h2>
      <p className="text-muted-foreground">Here's your portfolio overview.</p>
      
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-muted-foreground">Net Worth</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold font-headline">$1,234,567.89</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-muted-foreground">Day's Gain/Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-bold font-headline text-primary">+$5,432.10</p>
              <div className="flex items-center text-primary">
                <ArrowUpRight className="h-5 w-5" />
                <span className="font-semibold">1.25%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
