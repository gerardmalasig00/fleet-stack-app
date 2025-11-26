import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import DashboardService from "@/services/dashboard-service";
import {
    ArrowUpRight,
    Car,
    CircleCheck,
    ShieldUser,
    TrendingUp,
    UserPlus,
} from "lucide-react";
import { useMemo } from "react";

const dashboardCards = {
    "admins-total": {
        label: "All Admins",
        icon: ShieldUser,
    },
    "vehicles-total": {
        label: "Total Vehicles",
        icon: Car,
    },
    "active-vehicles": {
        label: "Active Vehicle",
        icon: TrendingUp,
    },
    "users-total": {
        label: "Total Users",
        icon: UserPlus,
    },
    "license-issued": {
        label: "License Issued",
        icon: ArrowUpRight,
    },
    "license-used": {
        label: "License Used",
        icon: CircleCheck,
    },
};

const DashboardSummary = () => {
    const { FetchDashboardSummary } = DashboardService();
    const { data, } = FetchDashboardSummary();

    const cardItems = useMemo(() => {
        return Object.entries(dashboardCards)?.map(([key, value]) => {
            const dashboardCardItem = data.find((item) => item.key === key)
            return {
                key,
                value: dashboardCardItem?.value ?? 0,
                label: value.label,
                icon: value.icon,
            };
        });
    }, [data]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 md:gap-4 lg:grid-cols-6 gap-4">
            {cardItems.length === 0 ? (
                <div className="h-[300px] grid place-items-center">
                    <Label>No Data found</Label>
                </div>
            ) : cardItems?.map((item) => {
                const Icon = item.icon
                return (
                    <Card key={item.key}>
                        <CardHeader>
                            <CardDescription ><span className="uppercase font-medium">{item.label}</span></CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {Number(item.value).toLocaleString("en-US")}
                            </CardTitle>
                            <CardAction><Icon opacity={0.6} /></CardAction>
                        </CardHeader>
                    </Card>
                )
            })}
        </div>
    );
};

export default DashboardSummary;
