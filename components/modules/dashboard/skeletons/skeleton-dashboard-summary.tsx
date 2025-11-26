import { Skeleton } from "@/components/ui/skeleton";

const SkeletonDashboardSummary = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 md:gap-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton
                    key={index}
                    className="min-w-[180px] md:min-w-0 h-[120px] rounded-lg"
                />
            ))}
        </div>
    );
};

export default SkeletonDashboardSummary;
