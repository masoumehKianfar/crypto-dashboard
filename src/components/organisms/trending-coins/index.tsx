"use client";

import { Avatar, AvatarImage } from "@/shadcn/components/ui/avatar";
import { Card, CardContent } from "@/shadcn/components/ui/card";
import { fetchData } from "@/src/lib/fetch-data";
import { TrendingCoin } from "@/src/types/global-type";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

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

  const router = useRouter();

  return (
    <div className="sm:overflow-auto sm:hide-scrollbar h-[550px] lg:h-full lg:absolute lg:inset-0 lg:border lg:border-light-primary-light lg:dark:bg-dark-gray-dark lg:rounded-md p-4 border-t border-light-primary-light">
      <p className="mb-6 text-subtitle">trending</p>
      {data?.coins?.map((coin: TrendingCoin) => (
        <Card
          onClick={() =>
            router.push(`/markets/market?id=${coin?.item?.coin_id}`)
          }
          key={coin?.item?.coin_id}
          className=" dark:shadow-none lg:cursor-pointer mt-4 lg:mt-6 dark:bg-dark-gray-dark lg:border-none lg:dark:hover:bg-dark-primary-light/80 hover:bg-light-gray-darker/50"
        >
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center justify-center">
              {coin?.item?.large ? (
                <Avatar className="h-7 w-7 rounded-full mr-4 ">
                  <AvatarImage
                    src={coin?.item?.large}
                    alt={coin?.item?.large}
                  />
                </Avatar>
              ) : (
                <div className="w-7 h-7 rounded-full mr-4 bg-slate-50 border border-dark-primary-light"></div>
              )}

              <div>
                <p className="text-label font-semibold">{coin?.item?.name}</p>
                <p className="text-caption  dark:text-dark-gray-light">
                  {coin?.item?.symbol}
                </p>
              </div>
            </div>

            <div>
              <p className="text-caption dark:text-dark-gray-light">
                #{coin?.item?.market_cap_rank}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}{" "}
    </div>
  );
};

export default TrendingCoinsComponent;
