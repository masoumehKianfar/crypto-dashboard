"use client";

import { useState } from "react";

import { useQuery } from "@tanstack/react-query";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/shadcn/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shadcn/components/ui/card";

import { Skeleton } from "@/shadcn/components/ui/skeleton";

import { fetchData } from "@/src/lib/fetch-data";

import { DarkColors } from "@/src/theme/color";

const timeRanges = [
  { label: "1h", days: "1" },
  { label: "1d", days: "1" },
  { label: "7d", days: "7" },
  { label: "30d", days: "30" },
];

interface PriceChartProps {
  coinId: string | null;
  symbol: string;
}

const PriceChart = ({ coinId, symbol }: PriceChartProps) => {
  const [selectedRange, setSelectedRange] = useState(timeRanges[1]);

  const { data, isLoading } = useQuery({
    queryKey: ["marketChart", coinId, selectedRange.label],

    queryFn: async () => {
      const response = await fetchData({
        path: `/coins/${coinId}/market_chart?vs_currency=usd&days=${selectedRange.days}`,
      });

      const result = response.prices.map((item: [number, number]) => ({
        time: item[0],
        price: item[1],
      }));

      if (selectedRange.label === "1h") {
        return result.slice(-12);
      }

      return result;
    },
    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchIntervalInBackground: false,
    retry: (failureCount, error) => {
      if (error instanceof Error && error.message.includes("429")) {
        return false;
      }
      return failureCount < 1;
    },
    enabled: !!coinId,
  });

  const formatXAxis = (value: number) => {
    const date = new Date(value);

    if (selectedRange.label === "1h" || selectedRange.label === "1d") {
      return date.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card className="border border-light-primary-light dark:bg-dark-gray-dark">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-6">
        <CardTitle className="text-body">
          {symbol.toUpperCase()}/USD Chart
        </CardTitle>
        <div className="flex gap-1 self-start sm:self-auto">
          {timeRanges.map((item) => (
            <Button
              key={item.label}
              size="sm"
              className="h-7 px-2.5 text-caption sm:h-8 sm:px-3 sm:text-bodysm"
              variant={
                item.label === selectedRange.label ? "default" : "outline"
              }
              onClick={() => setSelectedRange(item)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="h-[240px] sm:h-[320px] px-2 pb-4 sm:px-6 sm:pb-6">
        {isLoading || !data ? (
          <Skeleton className="h-full w-full dark:bg-dark-primary-dark bg-light-primary-light/20" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 8, right: 16, left: -12, bottom: 0 }}
            >
              <XAxis
                dataKey="time"
                tickFormatter={formatXAxis}
                minTickGap={32}
                tick={{ fontSize: 11 }}
              />
              <YAxis
                domain={["auto", "auto"]}
                width={65}
                tick={{ fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b1824",
                  borderColor: "#1a2c3d",
                  borderRadius: "8px",
                  color: "#f8fafc",
                }}
                labelStyle={{ color: "#94a3b8", marginBottom: "4px" }}
                labelFormatter={(value) =>
                  new Date(Number(value)).toLocaleString()
                }
                formatter={(value) => [
                  `${Number(value).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 6,
                  })}`,
                  "Price",
                ]}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke={DarkColors.success.light}
                fill={DarkColors.success.light}
                fillOpacity={0.15}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default PriceChart;
