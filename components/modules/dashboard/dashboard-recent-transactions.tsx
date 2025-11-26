import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import DashboardService from "@/services/dashboard-service";
import { ScrollText } from "lucide-react";
import { useMemo } from "react";
import { formatCurrency, formatDateTime } from "@/lib/utils";

const DashboardRcentTransactions = () => {
    const { FetchDashboardRecentTransactions } = DashboardService();
    const { data } = FetchDashboardRecentTransactions();

    const recentTransactionsData = useMemo(() => {
        return data.map(({ date, ...other }) => ({
            ...other,
            date: formatDateTime(new Date(date)),
        }));
    }, [data]);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="flex gap-2">
                    <ScrollText />
                    Recent Transactions
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 max-h-[350px] overflow-y-scroll">
                {recentTransactionsData.length === 0 ? (
                    <div className="h-[300px] grid place-items-center">
                        <Label>No Data found</Label>
                    </div>
                ) : recentTransactionsData.map((item, index) => (
                    <div key={item.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <Label>{item.txn}</Label>
                                <Label className="text-xs text-muted-foreground">
                                    {item.user} {item.type}
                                </Label>
                            </div>
                            <div className="flex flex-col gap-2 justify-center items-end">
                                <Label>{formatCurrency(item.amount, "PHP")}</Label>
                                <Button
                                    size="sm"
                                    variant={item.status === "Pending" ? "secondary" : "default"}
                                >
                                    {item.status}
                                </Button>
                            </div>
                        </div>
                        <Label className="text-xs text-muted-foreground">{item.date}</Label>
                        {!(index === recentTransactionsData.length - 1) && <Separator />}
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

export default DashboardRcentTransactions;
