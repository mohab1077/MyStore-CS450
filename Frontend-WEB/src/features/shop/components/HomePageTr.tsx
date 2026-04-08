import { useMemo } from "react";

function StatCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      
      <div className="text-2xl font-bold text-zinc-900">{value}</div>
      <div className="mt-1 text-base font-medium text-zinc-700">{title}</div>
      <div className="mt-1 text-sm text-zinc-500">{subtitle}</div>
    </div>
  );
}

function SectionCard({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm m-3 ">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-zinc-900">{title}</h2>
        {action ? <button className="text-2xl text-zinc-400">›</button> : null}
      </div>
      {children}
    </div>
  );
}

function ActivityBars() {
  const data = [3, 5, 2, 7, 4, 9, 6];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-6">
        <div>
          <div className="text-3xl font-bold text-zinc-900">32</div>
          <div className="mt-1 text-base text-zinc-500">Orders</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-zinc-900">18</div>
          <div className="mt-1 text-xl text-zinc-500">Bills</div>
        </div>
      </div>

      <div className="flex h-44 items-end gap-3 rounded-xl bg-zinc-50 px-3 pb-3 pt-6">
        {data.map((item, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-3">
            <div
              className="w-full rounded-t-xl bg-violet-500/80"
              style={{ height: `${item * 14}px` }}
            />
            <span className="text-sm text-zinc-500">D{index + 1}</span>
          </div>
        ))}
      </div>

      
    </div>
  );
}

function RevenueCard() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="pt-8 text-center">
        <div className="text-4xl font-bold text-zinc-900">$3,840</div>
        <p className="mx-auto mt-3 max-w-md text-lg leading-8 text-zinc-500">
          Total earnings from recent orders and paid invoices during this period.
        </p>
        <div className="pt-8 text-center">
        <button className="rounded-xl bg-zinc-200 px-6 py-3 text-base font-semibold text-zinc-900 transition hover:bg-zinc-300">
          View invoices
        </button>
      </div>
      </div>
      
    </div>
  );
}

function RecentOrdersCard() {
  const orders = [
    { id: "#1001", customer: "Ahmed Ali", amount: "$255", status: "Delivered" },
    { id: "#1002", customer: "Sara Mohamed", amount: "$340", status: "Processing" },
    { id: "#1003", customer: "Yousef Salem", amount: "$175", status: "Paid" },
  ];

  return (
    <div>
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center justify-between gap-4 rounded-xl bg-zinc-50 p-3">
            <div className="min-w-0">
              <div className="text-base font-semibold text-zinc-900">{order.id}</div>
              <div className="text-sm text-zinc-500">{order.customer}</div>
            </div>
            <div className="text-right">
              <div className="text-base font-semibold text-zinc-900">{order.amount}</div>
              <div className="text-sm text-zinc-500">{order.status}</div>
            </div>
          </div>
        ))}
      </div>

      
    </div>
  );
}

function TopProductsCard() {
  const products = [
    { name: "Nike Air Max", sales: 12 },
    { name: "Smart Watch", sales: 9 },
    { name: "Classic Cap", sales: 7 },
  ];

  return (
    <div className="space-y-3">
      {products.map((product, index) => (
        <div key={product.name} className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-sm font-semibold text-zinc-700">
              {index + 1}
            </div>
            <div className="truncate text-lg font-medium text-zinc-900">{product.name}</div>
          </div>
          <div className="text-lg font-semibold text-zinc-700">{product.sales}</div>
        </div>
      ))}

      
    </div>
  );
}


export default function TraderHomeDashboard() {
  const stats = useMemo(
    () => [
      { title: "Total Orders", value: "32", subtitle: "All time confirmed orders" },
      { title: "Total Bills", value: "18", subtitle: "Generated invoices" },
      { title: "Products", value: "24", subtitle: "Active listed products" },
      { title: "Customers", value: "14", subtitle: "Unique paying customers" },
      { title: "Earnings", value: "$3,840", subtitle: "Paid and collected" },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-[#f7f5f2] gap-3">
      <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold text-zinc-900">Home</h1>
      </div>
    </div>

      <div className="mx-auto max-w-7xl p-3 sm:p-4 lg:p-8">
        

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((item) => (
            <StatCard key={item.title} title={item.title} value={item.value} subtitle={item.subtitle} />
          ))}
        </div>

        <div className="mt-5 inline-flex rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-700 shadow-sm">
          Last 7 days
        </div>

        <div className="mt-5 grid gap-4 grid-cols-1 lg:grid-cols-2">
          

          <SectionCard title="Revenue summary" action="more">
            <RevenueCard />
          </SectionCard>
          <SectionCard title="Recent orders" action="more">
            <RecentOrdersCard />
          </SectionCard>
        </div>

        
       
      </div>
    </div>
  );
}
