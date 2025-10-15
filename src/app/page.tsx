import AppSidebar from '@/components/layout/app-sidebar';
import DashboardHeader from '@/components/dashboard/dashboard-header';
import PortfolioTable from '@/components/dashboard/portfolio-table';
import StockChart from '@/components/dashboard/stock-chart';
import TradePanel from '@/components/dashboard/trade-panel';
import MarketOverview from '@/components/dashboard/market-overview';

export default function Home() {
  return (
    <div className="bg-background text-foreground font-body">
      <div className="grid h-screen w-full grid-cols-[260px_1fr_360px]">
        <AppSidebar />
        <main className="flex flex-col gap-6 overflow-y-auto p-6">
          <DashboardHeader />
          <PortfolioTable />
        </main>
        <aside className="flex flex-col gap-6 overflow-y-auto border-l border-border p-6">
          <StockChart />
          <TradePanel />
          <MarketOverview />
        </aside>
      </div>
    </div>
  );
}
