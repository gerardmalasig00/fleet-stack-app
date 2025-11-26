import {
  TQueryParams,
  useDashboarRecentVehicles,
  useDashboarSummary,
  useDashboarVehicleStatus,
  useDashboarRecentNotifications,
  useDashboarRecentTransactions,
  useDashboarRecentUserActivities,
  useDashboarRecentUsers,
  useDashboarAnalytics,
} from "@/hooks/services-hooks/dashboard-service-hook";

const DashboardService = () => {
  const FetchDashboardSummary = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarSummary({
      ...params,
    });
    return { data, isLoading, isFetching };
  };

  const FetchDashboardAnalytics = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarAnalytics({
      ...params,
    });
    return { data, isLoading, isFetching };
  };

  const FetchDashboardVehicleStatus = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarVehicleStatus({
      ...params,
    });
    return { data, isLoading, isFetching };
  };

  const FetchDashboardRecentVehicles = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarRecentVehicles({
      ...params,
    });
    return { data, isLoading, isFetching };
  };

  const FetchDashboardRecentTransactions = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarRecentTransactions({
      ...params,
    });
    return { data, isLoading, isFetching };
  };
  const FetchDashboardRecentUsers = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarRecentUsers({
      ...params,
    });
    return { data, isLoading, isFetching };
  };
  const FetchDashboardRecentNotifications = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarRecentNotifications({
      ...params,
    });
    return { data, isLoading, isFetching };
  };
  const FetchDashboardRecentUserActivities = (params?: TQueryParams) => {
    const { data, isLoading, isFetching } = useDashboarRecentUserActivities({
      ...params,
    });
    return { data, isLoading, isFetching };
  };

  return {
    FetchDashboardSummary,
    FetchDashboardAnalytics,
    FetchDashboardVehicleStatus,
    FetchDashboardRecentVehicles,
    FetchDashboardRecentTransactions,
    FetchDashboardRecentUsers,
    FetchDashboardRecentNotifications,
    FetchDashboardRecentUserActivities,
  };
};

export default DashboardService;
