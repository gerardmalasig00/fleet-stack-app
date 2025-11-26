import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DASHBOARD_ANALYTICS } from "@/mocks/mock-dashboard";
import DashboardService from "@/services/dashboard-service";
import { Copy, SlidersHorizontal, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import DashboardAnalyticsChart from "./dashboard-analytics-chart";

const savedFilters = {
    dates: [
        {
            value: "12M",
            isActive: true,
        },
        {
            value: "6M",
            isActive: false,
        },
        {
            value: "3M",
            isActive: false,
        },
    ],
    types: [
        {
            value: "Vehicles",
            isActive: true,
        },
        {
            value: "Users",
            isActive: true,
        },
        {
            value: "Licenses",
            isActive: true,
        },
    ],
};

// The paremeter data can be changed to the real data type instead of getting the type in the mock DASHBOARD_ANALYTICS
type AnalyticsItem = (typeof DASHBOARD_ANALYTICS)[number];
const getAnalyticsSeries = (
    data: typeof DASHBOARD_ANALYTICS,
    types: string[]
): {
    name: string,
    data: number[]
}[] => {
    const seriesData = types.map((type) => {
        const seriesType = type.toLowerCase() as keyof AnalyticsItem
        const matchedTypeData = data.filter(item => !!item?.[seriesType])?.map((item) => Number(item?.[seriesType]))
        return ({
            name: type,
            data: matchedTypeData,
        })
    });

    return seriesData
};

const DashboardVehicleStatus = () => {
    const { FetchDashboardAnalytics } = DashboardService();
    const { data } = FetchDashboardAnalytics();

    const analyticsData = useMemo(() => {
        return {
            analyticsSeries: getAnalyticsSeries(data, savedFilters.types?.map(item => item.value)),
            categories: data.map((i) => i.month),
        };
    }, [data]);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <TrendingUp />
                    Adoption & Growth
                </CardTitle>
                <CardAction>
                    <div className=" flex-1 flex flex-row gap-2">
                        {Object.entries(savedFilters).map(([key, value], index) => (
                            <div key={key} className="hidden md:flex flex-row gap-2">
                                {value.map((item) => (
                                    <Button
                                        key={item.value}
                                        variant={item.isActive ? "default" : "outline"}
                                    >
                                        {item.value}
                                    </Button>
                                ))}

                                <Separator orientation="vertical" />
                            </div>
                        ))}
                        <Button size="icon" variant="outline">
                            <Copy />
                        </Button>
                        <Button size="icon" variant="outline">
                            <SlidersHorizontal />
                        </Button>
                    </div>
                </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] h-full overflow-auto">
                <DashboardAnalyticsChart series={analyticsData.analyticsSeries} categories={analyticsData.categories} />
            </CardContent>
        </Card>
    );
};

export default DashboardVehicleStatus;
