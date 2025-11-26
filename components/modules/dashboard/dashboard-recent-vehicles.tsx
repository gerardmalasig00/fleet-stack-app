import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import DashboardService from "@/services/dashboard-service";
import { CarFront } from "lucide-react";
import { useMemo } from "react";
import { formatDateTime } from "@/lib/utils";

const DashboardRcentVehicles = () => {
    const { FetchDashboardRecentVehicles } = DashboardService();
    const { data } = FetchDashboardRecentVehicles();

    const recentVehicleData = useMemo(() => {
        return data.map(({ date, ...other }) => ({
            ...other,
            date: formatDateTime(new Date(date)),
        }));
    }, [data]);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <CarFront />
                    Recent Vehicles
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] overflow-auto">
                {recentVehicleData.length === 0 ? (
                    <div className="h-[300px] grid place-items-center">
                        <Label>No Data found</Label>
                    </div>
                ) : recentVehicleData.map((item, index) => (
                    <div key={item.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-row gap-2 items-center">
                                <Button variant="outline" size="icon-lg">
                                    <CarFront size={300} />
                                </Button>
                                <div className="space-y-2">
                                    <Label>{item.plate}</Label>
                                    <Label className="text-xs text-muted-foreground">
                                        {item.owner}
                                    </Label>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 justify-center items-end">
                                <Button size="sm">{item.status}</Button>
                                <Label className="text-xs text-muted-foreground">
                                    {item.date}
                                </Label>
                            </div>
                        </div>
                        {!(index === recentVehicleData.length - 1) && <Separator />}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export default DashboardRcentVehicles;
