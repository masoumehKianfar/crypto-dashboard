"use client ";

import { Button } from "@/shadcn/components/ui/button";
import { Card, CardContent } from "@/shadcn/components/ui/card";
import { Input } from "@/shadcn/components/ui/input";
import { Dispatch, SetStateAction, useMemo } from "react";

import { ExchangeFilters } from "@/src/hooks/use-exchanges";
import { UseQueryResult } from "@tanstack/react-query";
import { exchangesHubsData } from "./data";
import { ExchangeHub } from "@/src/types/global-type";

interface ExchangeHubFiltersProps {
  setSelectedExchange: Dispatch<SetStateAction<ExchangeHub | null>>;
  filteredExchanges: (
    filters: ExchangeFilters,
  ) => UseQueryResult<ExchangeHub[], Error>;

  setSelectedExchangeName: Dispatch<SetStateAction<string>>;
  setSelectedCountry: Dispatch<SetStateAction<string>>;
  setSelectedCity: Dispatch<SetStateAction<string>>;
  setSearch: Dispatch<SetStateAction<string>>;
  selectedCountry: string;
  search: string;
  selectedCity: string;
  selectedExchangeName: string;
}

const ExchangeHubFilters = ({
  setSelectedExchange,
  filteredExchanges,
  setSelectedExchangeName,
  selectedExchangeName,
  setSelectedCountry,
  setSelectedCity,
  setSearch,
  selectedCountry,
  search,
  selectedCity,
}: ExchangeHubFiltersProps) => {
  const exchangeNames = useMemo(() => {
    return Array.from(
      new Set(exchangesHubsData.map((item: ExchangeHub) => item.exchange)),
    ).sort();
  }, []);

  const handleExchangeNameChange = (value: string) => {
    setSelectedExchangeName(value);
    setSelectedCountry("all");
    setSelectedCity("all");
    setSearch("");
    setSelectedExchange(null);
  };

  const handleCountryChange = (value: string) => {
    setSelectedCountry(value);
    setSelectedCity("all");
    setSelectedExchange(null);
  };

  const countries = useMemo(() => {
    const source =
      selectedExchangeName === "all"
        ? exchangesHubsData
        : exchangesHubsData.filter(
            (item: ExchangeHub) => item.exchange === selectedExchangeName,
          );

    return Array.from(
      new Set(source.map((item: ExchangeHub) => item.country)),
    ).sort();
  }, [selectedExchangeName]);

  const handleCityChange = (value: string) => {
    setSelectedCity(value);
    setSelectedExchange(null);
  };

  const cities = useMemo(() => {
    const source = exchangesHubsData.filter((item: ExchangeHub) => {
      const exchanges =
        selectedExchangeName === "all" ||
        item.exchange === selectedExchangeName;

      const country =
        selectedCountry === "all" || item.country === selectedCountry;

      return exchanges && country;
    });

    return Array.from(
      new Set(source.map((item: ExchangeHub) => item.city)),
    ).sort();
  }, [selectedExchangeName, selectedCountry]);

  const handleReset = () => {
    setSelectedExchangeName("all");
    setSelectedCountry("all");
    setSelectedCity("all");
    setSearch("");
    setSelectedExchange(null);
  };

  return (
    <Card>
      <CardContent className="grid gap-3 pt-6 md:grid-cols-5">
        <Input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedExchange(null);
          }}
          placeholder="Search exchange or city..."
        />

        <select
          value={selectedExchangeName}
          onChange={(e) => handleExchangeNameChange(e.target.value as string)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="all" className="bg-popover text-popover-foreground">
            All Exchanges
          </option>

          {exchangeNames.map((name) => (
            <option
              key={name}
              value={name}
              className="bg-popover text-popover-foreground"
            >
              {name}
            </option>
          ))}
        </select>

        <select
          value={selectedCountry}
          onChange={(e) => handleCountryChange(e.target.value as string)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="all" className="bg-popover text-popover-foreground">
            All Countries
          </option>

          {countries.map((country) => (
            <option
              key={country}
              value={country}
              className="bg-popover text-popover-foreground"
            >
              {country}
            </option>
          ))}
        </select>

        <select
          value={selectedCity}
          onChange={(e) => handleCityChange(e.target.value as string)}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="all" className="bg-popover text-popover-foreground">
            All Cities
          </option>

          {cities.map((city) => (
            <option
              key={city}
              value={city}
              className="bg-popover text-popover-foreground"
            >
              {city}
            </option>
          ))}
        </select>

        <Button type="button" variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </CardContent>
    </Card>
  );
};

export default ExchangeHubFilters;
