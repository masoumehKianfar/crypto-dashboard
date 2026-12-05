"use client";
import { useQuery } from "@tanstack/react-query";
import { CoinMarket } from "@/src/types/global-type";
import { useState } from "react";
import SearchComponent from "@/src/components/molecules/search";
import TableMarketComponent from "./table";
import ListMarketComponent from "../../../molecules/lists/market-list";
import { fetchData } from "@/src/lib/fetch-data";

const MarketTableComponent = ({ page = 1, perPage = 50 }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["market"],
    queryFn: () =>
      fetchData({
        path: `/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=24h`,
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
  });

  const [inputValue, setInputValue] = useState("");

  const filteredCoins = inputValue
    ? data?.filter((item: CoinMarket) =>
        item.name.toLowerCase().includes(inputValue.toLowerCase()),
      )
    : data;

  const searchHandler = (searchInputValue: string) => {
    setInputValue(searchInputValue);
  };

  return (
    <>
      {!isLoading ? (
        <div className="lg:dark:bg-dark-gray-dark w-full lg:p-4 ">
          <SearchComponent
            searchInputValue={inputValue}
            onSearch={searchHandler}
            placeHolder="search markets..."
            inputClassName="mb-4 lg:mb-6 lg:w-1/3 lg:px-2 py-4 lg:dark:bg-dark-gray-darker"
          />

          <div className="rounded-md border border-light-primary-light/50 overflow-hidden hidden lg:block">
            <TableMarketComponent coins={filteredCoins} />
          </div>

          <div className="lg:hidden max-h-[550px] overflow-y-auto">
            <ListMarketComponent coins={filteredCoins} />
          </div>
        </div>
      ) : (
        <div>...loading</div>
      )}
    </>
  );
};

export default MarketTableComponent;
