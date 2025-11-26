import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import DashboardService from "@/services/dashboard-service";
import { UserPlus } from "lucide-react";
import { useMemo } from "react";
import { formatDateTime } from "@/lib/utils";
import AvatarWithLabel from "@/components/ui/avatar-with-label";

const DashboardRcentUsers = () => {
    const { FetchDashboardRecentUsers } = DashboardService();
    const { data } = FetchDashboardRecentUsers();

    const recentUsersData = useMemo(() => {
        return data.map(({ date, ...other }) => ({
            ...other,
            date: formatDateTime(new Date(date)),
        }));
    }, [data]);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <UserPlus />
                    Recent Users
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] overflow-auto">
                {recentUsersData.length === 0 ? (
                    <div className="h-[300px] grid place-items-center">
                        <Label>No Data found</Label>
                    </div>
                ) : recentUsersData.map((item, index) => (
                    <div key={item.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <AvatarWithLabel
                                name={item.name}
                                subtitle={item.email}
                                src=""
                                loading={false}
                                className="p-0! border-0!"
                            />
                            <div className="flex flex-col gap-2 justify-center items-end">
                                <Label className="text-xs text-muted-foreground">
                                    {item.date}
                                </Label>
                            </div>
                        </div>
                        {!(index === recentUsersData.length - 1) && <Separator />}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export default DashboardRcentUsers;
