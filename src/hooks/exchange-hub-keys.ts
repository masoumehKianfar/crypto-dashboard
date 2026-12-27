import { ExchangeFilters } from "./use-exchanges";

export const exchangeHubKeys = {
  all: ["exchange-hubs"] as const,
  filtered: (filters: ExchangeFilters) =>
    [...exchangeHubKeys.all, filters] as const,
};
