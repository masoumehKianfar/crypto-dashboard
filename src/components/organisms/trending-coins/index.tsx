"use client";

import { fetchData } from "@/src/lib/fetch-data";
import { TrendingCoin } from "@/src/types/global-type";
import { useQuery } from "@tanstack/react-query";
import TrendingCoinsCard from "../../molecules/cards/trending-coins-card";

const TrendingCoinsComponent = () => {
  const { data } = useQuery({
    queryKey: ["trending"],

    queryFn: () => fetchData({ path: "/search/trending" }),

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
    <div className="overflow-auto hide-scrollbar lg:overflow-auto lg:show-scrollbar h-[550px] lg:h-full lg:absolute lg:inset-0 lg:border lg:border-light-primary-light lg:dark:bg-dark-gray-dark lg:rounded-md p-4 border-t border-light-primary-light">
      <p className="mb-6 text-subtitle">trending</p>

      <div>
        {data?.coins?.map((coin: TrendingCoin) => (
          <TrendingCoinsCard key={coin?.item?.coin_id} coin={coin} />
        ))}
      </div>
    </div>
  );
};

export default TrendingCoinsComponent;
