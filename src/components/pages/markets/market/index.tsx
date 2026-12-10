"use client";

import PriceChart from "@/src/components/molecules/charts/price-chart";

import { Badge } from "@/shadcn/components/ui/badge";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shadcn/components/ui/card";

import { fetchData } from "@/src/lib/fetch-data";

import { compactUsdFormat } from "@/src/utils/compact-usd-format";

import { usdFormats } from "@/src/utils/usd-formats";

import { useQuery } from "@tanstack/react-query";

import { useSearchParams } from "next/navigation";

import { useState } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shadcn/components/ui/avatar";
import stringSlicer from "@/src/utils/string-slicer";

const MarketComponent = () => {
  const params = useSearchParams();

  const coinId = params.get("id");

  const [showMore, setShowMore] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["coin-detail", coinId],

    queryFn: () =>
      fetchData({
        path: `/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`,
      }),

    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchIntervalInBackground: false,

    retry: (failurecount, error) => {
      if (error instanceof Error && error.message.includes("429")) {
        return false;
      }
      return failurecount < 1;
    },
    enabled: !!coinId,
  });

  if (isLoading) {
    return <div className="min-h-screen p-8 ">is loading...</div>;
  }

  if (!data) {
    return <div className="min-h-screen p-8 ">Coin not found</div>;
  }

  return (
    <div>
      <div className="flex items-center gap-4 my-8">
        <Avatar className="w-12 h-12 lg:w-14 lg:h-14">
          <AvatarImage src={data?.image?.large} alt={data?.name} />

          <AvatarFallback>
            {data?.symbol?.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <h1
              className="text-title lg:text-h4 font-bold
             tracking-tight"
            >
              {data?.name}
            </h1>

            <Badge
              variant="outline"
              className="rounded-full px-3 py-0.5 text-caption font-medium uppercase"
            >
              {data?.symbol}
            </Badge>
          </div>

          <span>Rank : #{data?.market_cap_rank ?? "—"}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-center items-start w-full h-full gap-2">
        <div className="flex-col items-center justify-center w-full lg:w-2/3 h-full">
          <PriceChart coinId={coinId} symbol={data?.symbol} />

          <Card className=" mt-2 dark:bg-dark-gray-dark border border-light-primary-light bg-light-primary-light/50 ">
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>

            <CardContent>
              <p>
                {!data?.description.en
                  ? "No description available."
                  : showMore
                    ? data?.description?.en
                    : stringSlicer({ text: data?.description?.en, slice: 500 })}

                {data?.description?.en &&
                  data?.description?.en.length > 500 && (
                    <button
                      className="ml-1 text-caption text-light-primary-light hover:underline"
                      onClick={() => setShowMore(!showMore)}
                    >
                      {!showMore ? "show more" : "show less"}
                    </button>
                  )}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex-col items-center justify-center h-full w-full lg:w-1/3">
          <Card className=" dark:bg-dark-gray-dark border border-light-primary-light bg-light-primary-light/50 ">
            <CardHeader>
              <CardTitle>{data?.symbol.toUpperCase()}</CardTitle>
            </CardHeader>

            <CardContent>
              <div>
                <div className="mb-4 ">
                  High :
                  <span className="ml-2">
                    {usdFormats({ price: data?.market_data?.high_24h?.usd })}
                  </span>
                </div>

                <div>
                  Low :
                  <span className="ml-2">
                    {usdFormats({ price: data?.market_data?.low_24h?.usd })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-2 dark:bg-dark-gray-dark border border-light-primary-light bg-light-primary-light/50 ">
            <CardHeader>
              <CardTitle>Fundamentals</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="mb-4 ">
                Spot :
                <span className="ml-2">
                  {usdFormats({ price: data?.market_data?.current_price?.usd })}
                </span>
              </div>

              <div className="mb-4 ">
                Market cap :
                <span className="ml-2">
                  {compactUsdFormat({
                    value: data?.market_data?.market_cap?.usd,
                  })}
                </span>
              </div>

              <div className="mb-4 ">
                Volume :
                <span className="ml-2">
                  {compactUsdFormat({
                    value: data?.market_data?.total_volume?.usd,
                  })}
                </span>
              </div>

              <div>
                ATH :
                <span className="ml-2">
                  {usdFormats({ price: data?.market_data?.ath?.usd })}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MarketComponent;
