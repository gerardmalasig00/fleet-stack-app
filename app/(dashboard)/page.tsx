"use client"

import SkeletonDashboardSummary from "@/components/modules/dashboard/skeletons/skeleton-dashboard-summary";
import SkeletonCard from "@/components/ui/skeleton-card";
import { lazy, Suspense } from "react";

const DashboardSummary = lazy(() => import("@/components/modules/dashboard/dashboard-summary"));
const DashboardAnalytics = lazy(() => import("@/components/modules/dashboard/dashboard-analytics"));
const DashboardVehicleStatus = lazy(() => import("@/components/modules/dashboard/dashboard-vehicle-status"));
const DashboardRecentVehicles = lazy(() => import("@/components/modules/dashboard/dashboard-recent-vehicles"));
const DashboardRecentTransactions = lazy(() => import("@/components/modules/dashboard/dashboard-recent-transactions"));
const DashboardRecentUsers = lazy(() => import("@/components/modules/dashboard/dashboard-recent-users"));
const DashboardRecentNotifications = lazy(() => import("@/components/modules/dashboard/dashboard-recent-notifications"));
const DashboardRecentUserActivities = lazy(() => import("@/components/modules/dashboard/dashboard-recent-user-activities"));

export default function Home() {
    return <div className="flex flex-col gap-4">
        <Suspense fallback={<SkeletonDashboardSummary />}>
            <DashboardSummary />
        </Suspense>
        <div className="grid grid-cols-2 items-stretch  md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className='col-span-2 md:col-span-4 lg:col-span-4' >
                {/* Analytics */}
                <Suspense fallback={<SkeletonCard />}>
                    <DashboardAnalytics />
                </Suspense>
            </div>
            <div className={'col-span-2'}>
                <Suspense fallback={<SkeletonCard />}>
                    <DashboardVehicleStatus />
                </Suspense>
            </div>
            <div className={'col-span-2'}>
                {/* Recent Vehicles */}
                <Suspense fallback={<SkeletonCard />}>
                    <DashboardRecentVehicles />
                </Suspense>
            </div>
            <div className={'col-span-2'}>
                {/* Recent Transactions */}
                <Suspense fallback={<SkeletonCard />}>
                    <DashboardRecentTransactions />
                </Suspense>
            </div>
            <div className={'col-span-2'}>
                {/* Recent Users */}
                <Suspense fallback={<SkeletonCard />}>
                    <DashboardRecentUsers />
                </Suspense>
            </div>
        </div>
        <div className="w-full flex flex-col gap-4 justify-center items-center md:flex-row">
            <DashboardRecentNotifications />
            <DashboardRecentUserActivities />
        </div>
    </div>;
}
