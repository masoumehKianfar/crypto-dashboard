"use client";

import { useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { ExchangeHub } from "@/src/types/global-type";
import { createLocationPinIcon } from "./create-location-pinIcon";
import { MapViewportController } from "./map-viewport-controller";
import MapActiveLocationDetailCard from "@/src/components/molecules/cards/map-active-location-detail-card";

interface ExchangesMapProps {
  exchanges: ExchangeHub[];
  selectedExchange: ExchangeHub | null;
  onSelectExchange: (exchange: ExchangeHub | null) => void;
}

export default function ExchangesMap({
  exchanges,
  selectedExchange,
  onSelectExchange,
}: ExchangesMapProps) {
  const [hoveredExchange, setHoveredExchange] = useState<ExchangeHub | null>(
    null,
  );

  const activeDetail = selectedExchange ?? hoveredExchange;

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-xl border bg-card shadow-sm">
      <MapContainer
        center={[40.7405, -73.9866]}
        zoom={12}
        minZoom={2}
        maxZoom={19}
        zoomSnap={0.25}
        zoomDelta={0.5}
        wheelPxPerZoomLevel={120}
        scrollWheelZoom
        preferCanvas
        attributionControl={false}
        className="z-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          keepBuffer={4}
          updateWhenZooming={false}
          updateWhenIdle={true}
        />

        <MapViewportController
          L={L}
          exchanges={exchanges}
          selectedExchange={selectedExchange}
        />

        {exchanges.map((exchange) => {
          const isActive =
            selectedExchange?.id === exchange.id ||
            hoveredExchange?.id === exchange.id;

          return (
            <Marker
              key={exchange.id}
              position={[exchange.lat, exchange.lng]}
              icon={createLocationPinIcon({ L, isActive })}
              eventHandlers={{
                mouseover: () => setHoveredExchange(exchange),
                mouseout: () =>
                  setHoveredExchange((prev) =>
                    prev?.id === exchange.id ? null : prev,
                  ),
                click: () => onSelectExchange(exchange),
              }}
            />
          );
        })}
      </MapContainer>

      {activeDetail && (
        <div className="pointer-events-auto absolute bottom-3 left-3 z-[400] w-72 max-w-[calc(100%-1.5rem)]">
          <MapActiveLocationDetailCard
            activeDetail={activeDetail}
            onSelectExchange={onSelectExchange}
            selectedExchange={selectedExchange}
          />
        </div>
      )}
    </div>
  );
}
