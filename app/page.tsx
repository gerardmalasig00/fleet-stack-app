"use client"

import DashboardService from "@/services/dashboard-service";

export default function Home() {
  const { FetchDashboardSummary } = DashboardService()
  const { data, isLoading } = FetchDashboardSummary()
  return <div>
    {data?.map(item => (<div key={item.key}>{item.key}</div>))}
  </div>;
}
