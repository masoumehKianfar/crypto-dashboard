"use client";
import { useQuery } from "@tanstack/react-query";
import { CoinMarket } from "@/src/types/global-type";
import { useState } from "react";
import SearchComponent from "@/src/components/molecules/search";
import TableMarketComponent from "./table";
import ListMarketComponent from "../../../molecules/lists/market-list";
import { fetchData } from "@/src/lib/fetch-data";
import { isPositiveChange } from "@/src/utils/is-positive-change";
import SelectComponent from "@/src/components/atoms/select";
import { filterOptions } from "./filter-data";

interface MarketTableComponentProps {
  page?: number;
  perPage?: number;
  showPagination?: boolean;
  showFilter?: boolean;
}

const MarketTableComponent = ({
  page = 1,
  perPage = 50,
  showPagination,
  showFilter = false,
}: MarketTableComponentProps) => {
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
  const [filterType, setFilterType] = useState("rank");

  let processedCoins: CoinMarket[] = inputValue
    ? data?.filter((item: CoinMarket) =>
        item.name.toLowerCase().includes(inputValue.toLowerCase()),
      )
    : (data ?? []);

  if (showFilter) {
    if (filterType === "positive") {
      processedCoins = processedCoins.filter((item) =>
        isPositiveChange({ value: item.price_change_percentage_24h }),
      );
    } else if (filterType === "negative") {
      processedCoins = processedCoins.filter(
        (item) =>
          !isPositiveChange({ value: item.price_change_percentage_24h }),
      );
    } else if (filterType === "A-Z") {
      processedCoins = [...processedCoins].sort((a, b) =>
        a.name.localeCompare(b.name),
      );
    } else if (filterType === "Z-A") {
      processedCoins = [...processedCoins].sort((a, b) =>
        b.name.localeCompare(a.name),
      );
    } else if (filterType === "high-price") {
      processedCoins = [...processedCoins].sort(
        (a, b) => (b.current_price ?? 0) - (a.current_price ?? 0),
      );
    } else if (filterType === "low-price") {
      processedCoins = [...processedCoins].sort(
        (a, b) => (a.current_price ?? 0) - (b.current_price ?? 0),
      );
    }
  }

  const searchHandler = (searchInputValue: string) => {
    setInputValue(searchInputValue);
  };

  return (
    <>
      {!isLoading ? (
        <div className="lg:dark:bg-dark-gray-dark w-full lg:p-4 ">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4 lg:mb-6 w-full">
            <SearchComponent
              searchInputValue={inputValue}
              onSearch={searchHandler}
              placeHolder="search markets..."
              inputClassName="w-full lg:w-[300px] lg:px-2 py-4 lg:dark:bg-dark-gray-darker"
            />

            {showFilter && (
              <span className="w-full lg:w-48">
                <SelectComponent
                  options={filterOptions}
                  value={filterType}
                  onValueChange={setFilterType}
                />
              </span>
            )}
          </div>

          <div className="rounded-md border border-light-primary-light/50 overflow-hidden hidden lg:block">
            <TableMarketComponent
              coins={processedCoins}
              showPagination={showPagination}
            />
          </div>

          <div className="lg:hidden max-h-[550px] overflow-y-auto">
            <ListMarketComponent coins={processedCoins} />
          </div>
        </div>
      ) : (
        <div>...loading</div>
      )}
    </>
  );
};

export default MarketTableComponent;
