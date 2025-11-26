import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import DashboardService from "@/services/dashboard-service";
import { Bell, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { formatDateTime } from "@/lib/utils";

const DashboardRcentUserActivities = () => {
    const { FetchDashboardRecentUserActivities } = DashboardService();
    const { data } = FetchDashboardRecentUserActivities();

    const recentUserActivitiesData = useMemo(() => {
        return data.map(({ date, ...other }) => ({
            ...other,
            date: formatDateTime(new Date(date)),
        }));
    }, [data]);

    return (
        <Card className="w-full h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <TrendingUp />
                    Recent User Activity
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] overflow-auto">
                {recentUserActivitiesData.length === 0 ? (
                    <div className="h-[300px] grid place-items-center">
                        <Label>No Data found</Label>
                    </div>
                ) : recentUserActivitiesData.map((item, index) => (
                    <div key={`${item.user}-${index}`} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <Label>{item.user}</Label>
                                <Label className="text-xs text-muted-foreground">
                                    {item.action}
                                </Label>
                            </div>
                            <div className="flex flex-col gap-2 justify-center items-end">
                                <Label>{item.date}</Label>
                            </div>
                        </div>
                        {!(index === recentUserActivitiesData.length - 1) && <Separator />}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export default DashboardRcentUserActivities;
