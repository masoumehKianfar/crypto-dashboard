"use client";
import { useState } from "react";
import { useExchangeHubs } from "@/src/hooks/use-exchanges";
import dynamic from "next/dynamic";
import ExchangeHubFilters from "./filters";
import ExchangesHubSidebar from "./sidebar";
import { ExchangeHub } from "@/src/types/global-type";

const ExchangesExplorer = () => {
  const [selectedExchange, setSelectedExchange] = useState<ExchangeHub | null>(
    null,
  );
  const [selectedExchangeName, setSelectedExchangeName] =
    useState<string>("all");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const { data: filteredExchanges = [], isLoading } = useExchangeHubs({
    exchange: selectedExchangeName,
    country: selectedCountry,
    city: selectedCity,
    search,
  });

  const ExchangesMap = dynamic(() => import("./map"), {
    ssr: false,
    loading: () => (
      <div className="flex h-[480px] w-full items-center justify-center rounded-xl border bg-muted/30 text-sm text-muted-foreground">
        Loading interactive map...
      </div>
    ),
  });

  return (
    <div className="space-y-6">
      <ExchangeHubFilters
        filteredExchanges={useExchangeHubs}
        setSelectedExchange={setSelectedExchange}
        search={search}
        selectedCity={selectedCity}
        selectedCountry={selectedCountry}
        selectedExchangeName={selectedExchangeName}
        setSelectedCity={setSelectedCity}
        setSelectedCountry={setSelectedCountry}
        setSelectedExchangeName={setSelectedExchangeName}
        setSearch={setSearch}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ExchangesMap
            exchanges={filteredExchanges}
            selectedExchange={selectedExchange}
            onSelectExchange={setSelectedExchange}
          />
        </div>

        <ExchangesHubSidebar
          filteredExchanges={filteredExchanges}
          isLoading={isLoading}
          selectedExchange={selectedExchange}
          setSelectedExchange={setSelectedExchange}
        />
      </div>
    </div>
  );
};

export default ExchangesExplorer;
