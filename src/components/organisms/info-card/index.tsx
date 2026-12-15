"use client";

import { fetchData } from "@/src/lib/fetch-data";
import { useQuery } from "@tanstack/react-query";
import OverviewCardInfo from "../../molecules/cards/overview-card-info";
import { compactUsdFormat } from "@/src/utils/compact-usd-format";
import { perscentFormat } from "@/src/utils/percent-format";

const CardsComponent = () => {
  const { data } = useQuery({
    queryKey: ["global"],
    queryFn: () => fetchData({ path: "/global" }),
    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchIntervalInBackground: false,
    retry: (failurecount, error) => {
      if (error instanceof Error && error.message.includes("429")) {
        return false;
      }
      return failurecount < 1;
    },
  });

  return (
    <div className="flex lg:flex-row flex-col gap-4">
      <OverviewCardInfo
        title="Market cap"
        value={compactUsdFormat({ value: data?.data?.total_market_cap?.usd })}
      />

      <OverviewCardInfo
        title="24h volume"
        value={compactUsdFormat({ value: data?.data?.total_volume?.usd })}
      />

      <OverviewCardInfo
        title="BTC dominance"
        value={`${data?.data?.market_cap_percentage?.btc?.toFixed(1) ?? 0}%`}
      />

      <OverviewCardInfo
        title="Cap change 24h"
        value={perscentFormat({
          value: data?.data?.market_cap_change_percentage_24h_usd,
        })}
      />
    </div>
  );
};

export default CardsComponent;
