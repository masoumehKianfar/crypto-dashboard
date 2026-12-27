import { exchangesHubsData } from "../components/organisms/exchanges-explorer/data";
import { ExchangeHub } from "../types/global-type";
import { ExchangeFilters } from "./use-exchanges";

export const fetchFilteredExchanges = async (
  filters: ExchangeFilters,
): Promise<ExchangeHub[]> => {
  const q = filters.search.trim().toLowerCase();

  return exchangesHubsData.filter((item) => {
    const matchExchange =
      filters.exchange === "all" || item.exchange === filters.exchange;

    const matchCountry =
      filters.country === "all" || item.country === filters.country;

    const matchCity = filters.city === "all" || item.city === filters.city;

    const matchSearch =
      !q ||
      item.exchange.toLowerCase().includes(q) ||
      item.branchName.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q) ||
      item.country.toLowerCase().includes(q) ||
      item.address.toLowerCase().includes(q);

    return matchExchange && matchCountry && matchCity && matchSearch;
  });
};
