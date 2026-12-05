interface fetchDataProps {
  path: string;
}

export const fetchData = async ({ path }: fetchDataProps) => {
  const BASE_URL = "https://api.coingecko.com/api/v3";

  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      accept: "application/json",
    },
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error(
        "coinGecko (429) limitation request, please try another time again",
      );
    }

    throw new Error(`Request is Failed ${response.status}`);
  }

  return response.json();
};
