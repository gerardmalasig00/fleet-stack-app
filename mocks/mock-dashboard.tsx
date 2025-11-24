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

export const RECENT_VEHICLES = [
    {
        id: 1,
        plate: "MH-12-AB-1234",
        owner: "Aarav Sharma",
        status: "Active",
        date: "Today, 08:15",
    },
    {
        id: 2,
        plate: "DL-08-CD-5678",
        owner: "Mahindra Bolero",
        status: "Active",
        date: "Today, 09:30",
    },
    {
        id: 3,
        plate: "KA-01-FF-9012",
        owner: "Aakash Leyland",
        status: "Inactive",
        date: "Yesterday, 15:45",
    },
    {
        id: 4,
        plate: "TN-22-GH-3456",
        owner: "Eicher Pro",
        status: "Active",
        date: "Yesterday, 14:20",
    },
    { id: 5, plate: "GJ-18-UJ-7890", owner: "", status: "Active", date: "" },
];

export const RECENT_TRANSACTIONS = [
    {
        id: 1,
        txn: "TXN-2024-10-1234",
        user: "Aarav Sharma",
        type: "License Purchase",
        amount: 15000,
        status: "Completed",
        date: "Today, 11:00",
    },
    {
        id: 2,
        txn: "TXN-2024-10-1233",
        user: "Maya Rao",
        type: "Subscription Renewal",
        amount: 25000,
        status: "Completed",
        date: "Today, 10:30",
    },
    {
        id: 3,
        txn: "TXN-2024-10-1232",
        user: "Imran Khan",
        type: "License Purchase",
        amount: 8500,
        status: "Pending",
        date: "Yesterday, 18:20",
    },
    {
        id: 4,
        txn: "TXN-2024-10-1231",
        user: "Sophia Das",
        type: "Add-on Features",
        amount: 5000,
        status: "Completed",
        date: "Yesterday, 16:45",
    },
];

export const RECENT_USERS = [
    {
        id: 1,
        name: "Aarav Sharma",
        email: "aarav.sharma@email.com",
        date: "Today, 09:22",
    },
    {
        id: 2,
        name: "Maya Rao",
        email: "maya.rao@email.com",
        date: "Today, 14:10",
    },
    {
        id: 3,
        name: "Ibrahim Khan",
        email: "ibrahim.k@email.com",
        date: "Yesterday, 20:06",
    },
    {
        id: 4,
        name: "Sophia Das",
        email: "sophia.d@email.com",
        date: "Yesterday, 18:43",
    },
    {
        id: 5,
        name: "Ethan Patel",
        email: "ethan.p@email.com",
        date: "Oct 14, 09:33",
    },
];

export const VEHICLE_STATUS = {
    vehicleStatus: [
        {
            label: "Running",
            count: 2986,
            percentage: 26.61,
        },
        {
            label: "Stop",
            count: 111,
            percentage: 0.99,
        },
        {
            label: "Not Working (48 hours)",
            count: 7194,
            percentage: 64.08,
        },
        {
            label: "No Data",
            count: 935,
            percentage: 8.33,
        },
    ],
    totalVehicles: 11226,
};

export const RECENT_NOTIFICATIONS = [
    {
        title: "Device offline > 24h",
        description: "7 vehicles require attention",
        time: "2025-11-24T12:00:00Z",
    },
    {
        title: "New admin invited",
        description: "sofia.al@sample.com",
        time: "2025-11-24T11:00:00Z",
    },
    {
        title: "License quota nearing",
        description: "85% of quota consumed",
        time: "2025-11-24T09:00:00Z",
    },
    {
        title: "Report generated",
        description: "October Utilization PDF",
        time: "2025-11-23T12:00:00Z",
    },
    {
        title: "System maintenance",
        description: "Scheduled for Oct 26",
        time: "2025-11-22T12:00:00Z",
    },
];

export const RECENT_USER_ACTIVITIES = [
    {
        user: "Aarav S.",
        action: "created geofence “Warehouse 7”",
        time: "2025-11-24T08:12:00Z",
    },
    {
        user: "Maya R.",
        action: "added 17 vehicles via CSV",
        time: "2025-11-24T09:45:00Z",
    },
    {
        user: "Ibrahim K.",
        action: "updated user profile #ID-183",
        time: "2025-11-24T10:26:00Z",
    },
    {
        user: "Sophia D.",
        action: "scheduled daily idle report",
        time: "2025-11-24T11:29:00Z",
    },
    {
        user: "Ethan P.",
        action: "exported monthly analytics",
        time: "2025-11-24T12:55:00Z",
    },
];
