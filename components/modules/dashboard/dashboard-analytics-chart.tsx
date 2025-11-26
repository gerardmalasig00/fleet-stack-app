"use client";

import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), {
    ssr: false,
});
const DashboardAnalyticsChart = ({
    series,
    categories,
}: {
    series: { name: string; data: number[] }[];
    categories: string[];
}) => {
    const analyticsOptions: ApexCharts.ApexOptions = {
        chart: {
            type: "line",
            height: 320,
            toolbar: { show: false },
        },

        stroke: {
            curve: "smooth",
            width: 3,
        },

        colors: ["#4B9EFF", "#7D7AFF", "#9B9B9B"], // adjust to your theme

        grid: {
            borderColor: "#e5e7eb",
        },

        xaxis: {
            categories: categories,
            labels: {
                style: { fontSize: "12px" },
            },
        },

        yaxis: {
            labels: {
                formatter: (val: number) =>
                    val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val.toString(),
            },
        },

        legend: {
            position: "top",
            horizontalAlign: "right",
        },

        markers: {
            size: 0,
        },

        tooltip: {
            shared: true,
            intersect: false,
        },
    };

    return (
        <Chart
            options={analyticsOptions}
            series={series}
            type="line"
            height={320}
        />
    );
}

export default DashboardAnalyticsChart
