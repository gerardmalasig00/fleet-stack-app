import { DASHBOARD_SUMMARY } from "@/mocks/mock-dashboard";
import { mockFetch } from "@/mocks/mock-fns";
import { useQuery } from "@tanstack/react-query";

export type TQueryParams = {
    [key: string]: string
}

const queryKeys = {
    "dashboard-summary": (params?: TQueryParams) => ["fetch-dashboard-summary", { ...params }]
}

export const useDashboarSummary = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-summary"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_SUMMARY>(DASHBOARD_SUMMARY, 100)
    const query = useQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard summary`,
        },
    });

    return { queryKey, ...query }
}
