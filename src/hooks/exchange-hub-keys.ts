import { ExchangeFilters } from "./use-exchages";

export const exchangeHubKeys = {
  all: ["exchange-hubs"] as const,
  filtered: (filters: ExchangeFilters) =>
    [...exchangeHubKeys.all, filters] as const,
};
