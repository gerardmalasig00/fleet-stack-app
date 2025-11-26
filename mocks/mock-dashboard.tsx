export const DASHBOARD_SUMMARY = [
    {
        key: "admins-total",
        value: 276,
    },
    {
        key: "vehicles-total",
        value: 3577,
    },
    {
        key: "active-vehicles",
        value: 2986,
    },
    {
        key: "users-total",
        value: 3847,
    },
    {
        key: "license-issued",
        value: 57067,
    },
    {
        key: "license-used",
        value: 48234,
    },
];

export const DASHBOARD_ANALYTICS = [
    { month: "Jan", vehicles: 500, users: 50, licenses: 5 },
    { month: "Feb", vehicles: 1000, users: 150, licenses: 15 },
    { month: "Mar", vehicles: 2000, users: 300, licenses: 25 },
    { month: "Apr", vehicles: 3500, users: 500, licenses: 50 },
    { month: "May", vehicles: 5000, users: 800, licenses: 80 },
    { month: "Jun", vehicles: 7000, users: 1200, licenses: 120 },
    { month: "Jul", vehicles: 9000, users: 1800, licenses: 180 },
    { month: "Aug", vehicles: 12000, users: 2500, licenses: 250 },
    { month: "Sep", vehicles: 15000, users: 3200, licenses: 320 },
    { month: "Oct", vehicles: 18500, users: 4000, licenses: 400 },
    { month: "Nov", vehicles: 22000, users: 5000, licenses: 500 },
    { month: "Dec", vehicles: 26000, users: 6200, licenses: 650 },
];

export const DASHBOARD_RECENT_VEHICLES = [
    {
        id: 1,
        plate: "MH-12-AB-1234",
        owner: "Aarav Sharma",
        status: "Active",
        date: "2025-11-25T08:15:23Z",
    },
    {
        id: 2,
        plate: "DL-08-CD-5678",
        owner: "Mahindra Bolero",
        status: "Active",
        date: "2025-11-24T09:30:44Z",
    },
    {
        id: 3,
        plate: "KA-01-FF-9012",
        owner: "Aakash Leyland",
        status: "Inactive",
        date: "2025-11-24T15:45:10Z",
    },
    {
        id: 4,
        plate: "TN-22-GH-3456",
        owner: "Eicher Pro",
        status: "Active",
        date: "2025-11-22T14:20:57Z",
    },
    {
        id: 5,
        plate: "GJ-18-UJ-7890",
        owner: "",
        status: "Active",
        date: "2025-11-21T10:12:05Z",
    },
];

export const DASHBOARD_RECENT_TRANSACTIONS = [
    {
        id: 1,
        txn: "TXN-2024-10-1234",
        user: "Aarav Sharma",
        type: "License Purchase",
        amount: 15000,
        status: "Completed",
        date: "2025-02-05T11:00:12Z",
    },
    {
        id: 2,
        txn: "TXN-2024-10-1233",
        user: "Maya Rao",
        type: "Subscription Renewal",
        amount: 25000,
        status: "Completed",
        date: "2025-02-04T10:30:33Z",
    },
    {
        id: 3,
        txn: "TXN-2024-10-1232",
        user: "Imran Khan",
        type: "License Purchase",
        amount: 8500,
        status: "Pending",
        date: "2024-12-21T18:20:14Z",
    },
    {
        id: 4,
        txn: "TXN-2024-10-1231",
        user: "Sophia Das",
        type: "Add-on Features",
        amount: 5000,
        status: "Completed",
        date: "2024-12-22T16:45:55Z",
    },
];

export const DASHBOARD_RECENT_USERS = [
    {
        id: 1,
        name: "Aarav Sharma",
        email: "aarav.sharma@email.com",
        date: "2025-02-01T09:22:01Z",
    },
    {
        id: 2,
        name: "Maya Rao",
        email: "maya.rao@email.com",
        date: "2025-01-29T14:10:59Z",
    },
    {
        id: 3,
        name: "Ibrahim Khan",
        email: "ibrahim.k@email.com",
        date: "2024-12-30T20:06:42Z",
    },
    {
        id: 4,
        name: "Sophia Das",
        email: "sophia.d@email.com",
        date: "2024-12-27T18:43:19Z",
    },
    {
        id: 5,
        name: "Ethan Patel",
        email: "ethan.p@email.com",
        date: "2024-10-14T09:33:00Z",
    },
];


export const DASHBOARD_VEHICLE_STATUS = {
    vehicleStatus: [
        {
            label: "Running",
            count: 2986,
        },
        {
            label: "Stop",
            count: 111,
        },
        {
            label: "Not Working (48 hours)",
            count: 7194,
        },
        {
            label: "No Data",
            count: 935,
        },
    ],
    totalVehicles: 11226,
};

export const DASHBOARD_RECENT_NOTIFICATIONS = [
    {
        title: "Device offline > 24h",
        description: "7 vehicles require attention",
        date: "2025-11-24T12:00:00Z",
    },
    {
        title: "New admin invited",
        description: "sofia.al@sample.com",
        date: "2025-11-24T11:00:00Z",
    },
    {
        title: "License quota nearing",
        description: "85% of quota consumed",
        date: "2025-11-24T09:00:00Z",
    },
    {
        title: "Report generated",
        description: "October Utilization PDF",
        date: "2025-11-23T12:00:00Z",
    },
    {
        title: "System maintenance",
        description: "Scheduled for Oct 26",
        date: "2025-11-22T12:00:00Z",
    },
];

export const DASHBOARD_RECENT_USER_ACTIVITIES = [
    {
        user: "Aarav S.",
        action: "created geofence “Warehouse 7”",
        date: "2025-11-24T08:12:00Z",
    },
    {
        user: "Maya R.",
        action: "added 17 vehicles via CSV",
        date: "2025-11-24T09:45:00Z",
    },
    {
        user: "Ibrahim K.",
        action: "updated user profile #ID-183",
        date: "2025-11-24T10:26:00Z",
    },
    {
        user: "Sophia D.",
        action: "scheduled daily idle report",
        date: "2025-11-24T11:29:00Z",
    },
    {
        user: "Ethan P.",
        action: "exported monthly analytics",
        date: "2025-11-24T12:55:00Z",
    },
];
