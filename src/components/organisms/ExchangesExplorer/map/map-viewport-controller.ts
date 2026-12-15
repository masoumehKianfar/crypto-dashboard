import { ExchangeHub } from "@/src/types/global-type";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

interface MapViewportControllerProps {
  L: any;
  exchanges: ExchangeHub[];
  selectedExchange: ExchangeHub | null;
}

export function MapViewportController({
  L,
  exchanges,
  selectedExchange,
}: MapViewportControllerProps) {
  const map = useMap();

  useEffect(() => {
    if (selectedExchange) {
      map.flyTo([selectedExchange.lat, selectedExchange.lng], 12, {
        duration: 0.65,
      });

      return;
    }

    if (exchanges.length === 1) {
      map.flyTo([exchanges[0].lat, exchanges[0].lng], 11, { duration: 0.65 });

      return;
    }

    if (exchanges.length > 1) {
      const bounds = L.latLngBounds(
        exchanges.map((item) => [item.lat, item.lng] as [number, number]),
      );

      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 6, duration: 0.65 });
    }
  }, [exchanges, selectedExchange, map]);

  return null;
}
