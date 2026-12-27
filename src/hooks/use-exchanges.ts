import { fetchFilteredExchanges } from "./fetch-filtered-exchanges";
import { exchangeHubKeys } from "./exchange-hub-keys";
import { useQuery } from "@tanstack/react-query";

export interface ExchangeFilters {
  exchange: string;
  country: string;
  city: string;
  search: string;
}

export const useExchangeHubs = (filters: ExchangeFilters) =>
  useQuery({
    queryKey: exchangeHubKeys.filtered(filters),
    queryFn: () => fetchFilteredExchanges(filters),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
  });
