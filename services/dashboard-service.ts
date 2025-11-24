import {
  TQueryParams,
  useDashboarSummary,
} from "@/hooks/services-hooks/dashboard-service-hook";

const DashboardService = () => {
  const FetchDashboardSummary = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarSummary({
      ...params,
    });
    return { data, isLoading, isFetching };
  };
  return {
    FetchDashboardSummary,
  };
};

export default DashboardService;
