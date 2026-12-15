"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SearchComponent from "@/src/components/molecules/search";
import TableMarketsComponent from "../tables/table-market";
import ListMarketComponent from "../../molecules/lists/market-list";
import { fetchData } from "@/src/lib/fetch-data";
import { isPositiveChange } from "@/src/utils/is-positive-change";
import SelectComponent from "@/src/components/atoms/select";
import { filterOptions } from "../tables/filter-data";
import { CoinMarket } from "@/src/types/global-type";

const MarketsTableComponent = () => {
  const pathName = usePathname();
  const showFilter = pathName.includes("markets") ? true : false;

  const page = 1;
  const perPage = 50;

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
    switch (filterType) {
      case "positive":
        processedCoins = processedCoins.filter((item) =>
          isPositiveChange({ value: item.price_change_percentage_24h }),
        );

        break;

      case "negative":
        processedCoins = processedCoins.filter(
          (item) =>
            !isPositiveChange({ value: item.price_change_percentage_24h }),
        );

        break;

      case "A-Z":
        processedCoins = [...processedCoins].sort((a, b) =>
          a.name.localeCompare(b.name),
        );

        break;

      case "Z-A":
        processedCoins = [...processedCoins].sort((a, b) =>
          b.name.localeCompare(a.name),
        );

        break;

      case "high-price":
        processedCoins = [...processedCoins].sort(
          (a, b) => (b.current_price ?? 0) - (a.current_price ?? 0),
        );

        break;

      case "low-price":
        processedCoins = [...processedCoins].sort(
          (a, b) => (a.current_price ?? 0) - (b.current_price ?? 0),
        );

        break;

      default:
        processedCoins = [...processedCoins].sort(
          (a, b) => (a.market_cap_rank ?? 0) - (b.market_cap_rank ?? 0),
        );

        break;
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
            <TableMarketsComponent coins={processedCoins} />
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

export default MarketsTableComponent;
