import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import DashboardService from "@/services/dashboard-service";
import { Bell } from "lucide-react";
import { useMemo } from "react";
import { formatDateTime } from "@/lib/utils";

const DashboardRcentNotifications = () => {
    const { FetchDashboardRecentNotifications } = DashboardService();
    const { data } = FetchDashboardRecentNotifications();

    const recentNotificationsData = useMemo(() => {
        return data.map(({ date, ...other }) => ({
            ...other,
            date: formatDateTime(new Date(date)),
        }));
    }, [data]);

    return (
        <Card className="w-full h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <Bell />
                    Recent Notifications
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] overflow-auto">
                {recentNotificationsData.length === 0 ? (
                    <div className="h-[300px] grid place-items-center">
                        <Label>No Data found</Label>
                    </div>
                ) : recentNotificationsData.map((item, index) => (
                    <div key={`${item.title}-${index}`} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <Label>{item.title}</Label>
                                <Label className="text-xs text-muted-foreground">
                                    {item.description}
                                </Label>
                            </div>
                            <div className="flex flex-col gap-2 justify-center items-end">
                                <Label>{item.date}</Label>
                            </div>
                        </div>
                        {!(index === recentNotificationsData.length - 1) && <Separator />}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export default DashboardRcentNotifications;
