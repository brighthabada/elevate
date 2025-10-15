"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

export default function TradePanel() {
  const { toast } = useToast();

  const handleTrade = (action: 'Buy' | 'Sell') => {
    toast({
        title: `Order Placed!`,
        description: `${action} order for AAPL has been successfully placed.`,
        variant: "default",
      });
  }

  const TradeForm = ({ action }: { action: 'Buy' | 'Sell' }) => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="order-type">Order Type</Label>
        <Select defaultValue="market">
          <SelectTrigger id="order-type">
            <SelectValue placeholder="Select order type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="market">Market Order</SelectItem>
            <SelectItem value="limit">Limit Order</SelectItem>
            <SelectItem value="stop">Stop Order</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="quantity">Quantity</Label>
        <Input id="quantity" type="number" placeholder="0.00" />
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Estimated Cost</span>
        <span className="font-medium">$0.00</span>
      </div>
      <Button 
        onClick={() => handleTrade(action)} 
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {action} AAPL
      </Button>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Trade</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy">Buy</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="mt-4">
            <TradeForm action="Buy" />
          </TabsContent>
          <TabsContent value="sell" className="mt-4">
            <TradeForm action="Sell" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
