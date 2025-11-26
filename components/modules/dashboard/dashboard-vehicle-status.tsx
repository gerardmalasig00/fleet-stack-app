import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import DashboardService from "@/services/dashboard-service";
import { Car } from "lucide-react";
import { useMemo } from "react";

const getPercentage = (count: number, total: number) => {
    return ((count / total) * 100).toFixed(2);
};

const DashboardVehicleStatus = () => {
    const { FetchDashboardVehicleStatus } = DashboardService();
    const { data } = FetchDashboardVehicleStatus();

    const statuses = useMemo(() => {
        return data.vehicleStatus.map(({ label, count }) => ({
            label,
            count,
            percentage: getPercentage(count, data.totalVehicles),
        }));
    }, [data]);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <Car />
                    Vehicle Status
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] overflow-auto">
                {statuses.length === 0 ? (
                    <div className="h-[300px] grid place-items-center">
                        <Label>No Data found</Label>
                    </div>
                ) : (
                    statuses.map((item) => (
                        <div key={item.label} className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label>{item.label}</Label>
                                <p className="text-sm">
                                    {Number(item.count).toLocaleString()}{" "}
                                    <span className="text-sm text-muted-foreground">
                                        ({item.percentage}%)
                                    </span>
                                </p>
                            </div>
                            <Slider
                                className="[&>*:nth-child(2)]:hidden "
                                defaultValue={[item.count]}
                                max={data.totalVehicles}
                                contentEditable={false}
                            />
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
};

export default DashboardVehicleStatus;
