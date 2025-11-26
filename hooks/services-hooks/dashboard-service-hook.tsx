import { DASHBOARD_ANALYTICS, DASHBOARD_RECENT_NOTIFICATIONS, DASHBOARD_RECENT_TRANSACTIONS, DASHBOARD_RECENT_USER_ACTIVITIES, DASHBOARD_RECENT_USERS, DASHBOARD_RECENT_VEHICLES, DASHBOARD_SUMMARY, DASHBOARD_VEHICLE_STATUS } from "@/mocks/mock-dashboard";
import { mockFetch } from "@/mocks/mock-fns";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";

export type TQueryParams = {
    [key: string]: string
}

const queryKeys = {
    "dashboard-summary": (params?: TQueryParams) => ["fetch-dashboard-summary", { ...params }],
    "dashboard-analytics": (params?: TQueryParams) => ["fetch-dashboard-analytics", { ...params }],
    "dashboard-vehicle-status": (params?: TQueryParams) => ["fetch-dashboard-vehicle-status", { ...params }],
    "dashboard-recent-vehicles": (params?: TQueryParams) => ["fetch-dashboard-recent-vehicles", { ...params }],
    "dashboard-recent-transactions": (params?: TQueryParams) => ["fetch-dashboard-recent-transactions", { ...params }],
    "dashboard-recent-users": (params?: TQueryParams) => ["fetch-dashboard-recent-users", { ...params }],
    "dashboard-recent-notifications": (params?: TQueryParams) => ["fetch-dashboard-recent-notifications", { ...params }],
    "dashboard-recent-user-activities": (params?: TQueryParams) => ["fetch-dashboard-recent-user-activities", { ...params }],
}

export const useDashboarSummary = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-summary"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_SUMMARY>(DASHBOARD_SUMMARY, 500)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard summary`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarAnalytics = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-analytics"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_ANALYTICS>(DASHBOARD_ANALYTICS, 500)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard analytics`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarVehicleStatus = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-vehicle-status"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_VEHICLE_STATUS>(DASHBOARD_VEHICLE_STATUS, 100)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard vehicle status`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarRecentVehicles = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-recent-vehicles"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_RECENT_VEHICLES>(DASHBOARD_RECENT_VEHICLES, 100)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard recent vehicles`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarRecentTransactions = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-recent-transactions"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_RECENT_TRANSACTIONS>(DASHBOARD_RECENT_TRANSACTIONS, 1500)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard recent transactions`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarRecentUsers = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-recent-users"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_RECENT_USERS>(DASHBOARD_RECENT_USERS, 100)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard recent users`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarRecentNotifications = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-recent-notifications"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_RECENT_NOTIFICATIONS>(DASHBOARD_RECENT_NOTIFICATIONS, 100)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard recent notifications`,
        },
    });

    return { queryKey, ...query }
}

export const useDashboarRecentUserActivities = (params?: TQueryParams) => {
    const queryKey = queryKeys["dashboard-recent-user-activities"](params)
    const queryFn = () => mockFetch<typeof DASHBOARD_RECENT_USER_ACTIVITIES>(DASHBOARD_RECENT_USER_ACTIVITIES, 100)
    const query = useSuspenseQuery({
        queryKey,
        queryFn,
        select: (data) => data.data,
        meta: {
            errorMessage: `Error fetching dashboard recent user activities`,
        },
    });

    return { queryKey, ...query }
}

