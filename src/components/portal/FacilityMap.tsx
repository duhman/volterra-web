"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapIcon, ChevronDown, ChevronUp, Zap, Battery } from "lucide-react";
import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
  MarkerPopup,
  MarkerTooltip,
  useMap,
} from "@/components/ui/map";
import { Button } from "@/components/ui/button";
import type { Charger } from "@/lib/portal/mock-data";
import { cn } from "@/lib/utils";

// Tromsdalen center coordinates (Solsiden Borettslag area)
const TROMSDALEN_CENTER: [number, number] = [19.0137, 69.6488];
const DEFAULT_ZOOM = 17;

type FacilityMapProps = {
  chargers: Charger[];
  selectedChargerId?: string | null;
  onChargerSelect?: (charger: Charger) => void;
  className?: string;
};

function ChargerPopupContent({ charger }: { charger: Charger }) {
  return (
    <div className="min-w-[180px]">
      <div className="flex items-center gap-2 mb-2">
        <div
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center",
            charger.status === "online"
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600",
          )}
        >
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <p className="font-semibold text-sm">{charger.name}</p>
          <p className="text-xs text-muted-foreground">
            {charger.serialNumber}
          </p>
        </div>
      </div>
      <div className="space-y-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Battery className="w-3.5 h-3.5" />
          <span>{charger.power} kW</span>
        </div>
        <p>{charger.location}</p>
      </div>
      <div className="mt-2 pt-2 border-t">
        <span
          className={cn(
            "text-xs font-medium px-2 py-0.5 rounded-full",
            charger.status === "online"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700",
          )}
        >
          {charger.status === "online" ? "Tilkoblet" : "Frakoblet"}
        </span>
      </div>
    </div>
  );
}

function MapContent({
  chargers,
  selectedChargerId,
  onChargerSelect,
}: Omit<FacilityMapProps, "className">) {
  const { map, isLoaded } = useMap();

  // Fly to selected charger when it changes
  useEffect(() => {
    if (!isLoaded || !map || !selectedChargerId) return;

    const charger = chargers.find((c) => c.id === selectedChargerId);
    if (charger?.coordinates) {
      map.flyTo({
        center: [charger.coordinates.lng, charger.coordinates.lat],
        zoom: 18,
        duration: 1000,
      });
    }
  }, [selectedChargerId, chargers, map, isLoaded]);

  // Filter chargers with coordinates
  const mappableChargers = chargers.filter((c) => c.coordinates);

  return (
    <>
      <MapControls position="top-right" showZoom showFullscreen />

      {mappableChargers.map((charger) => (
        <MapMarker
          key={charger.id}
          longitude={charger.coordinates!.lng}
          latitude={charger.coordinates!.lat}
          onClick={() => onChargerSelect?.(charger)}
        >
          <MarkerContent>
            <div
              className={cn(
                "w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-transform hover:scale-110",
                charger.status === "online" ? "bg-green-500" : "bg-red-500",
                selectedChargerId === charger.id &&
                  "ring-2 ring-offset-2 ring-primary",
              )}
            >
              <Zap className="w-3 h-3 text-white" />
            </div>
          </MarkerContent>

          <MarkerTooltip>{charger.name}</MarkerTooltip>

          <MarkerPopup closeButton>
            <ChargerPopupContent charger={charger} />
          </MarkerPopup>
        </MapMarker>
      ))}
    </>
  );
}

export function FacilityMap({
  chargers,
  selectedChargerId,
  onChargerSelect,
  className,
}: FacilityMapProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Memoize chargers with coordinates to avoid filtering on every render
  const chargersWithCoords = useMemo(
    () => chargers.filter((c) => c.coordinates),
    [chargers],
  );

  // Memoize center calculation
  const center = useMemo<[number, number]>(() => {
    if (chargersWithCoords.length === 0) {
      return TROMSDALEN_CENTER;
    }
    return [
      chargersWithCoords.reduce((sum, c) => sum + c.coordinates!.lng, 0) /
        chargersWithCoords.length,
      chargersWithCoords.reduce((sum, c) => sum + c.coordinates!.lat, 0) /
        chargersWithCoords.length,
    ];
  }, [chargersWithCoords]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className={cn(
        "bg-white rounded-xl shadow-sm border border-snow overflow-hidden",
        className,
      )}
    >
      {/* Toggle Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-snow/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sea/10 flex items-center justify-center">
            <MapIcon className="w-5 h-5 text-sea" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-dark">Kart over ladere</h3>
            <p className="text-sm text-dark/60">
              {chargersWithCoords.length} ladere med plassering
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-dark/60">
            {isExpanded ? "Skjul" : "Vis"}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-dark/60" />
          ) : (
            <ChevronDown className="w-5 h-5 text-dark/60" />
          )}
        </div>
      </button>

      {/* Collapsible Map - Adaptive height for mobile */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {/* Mobile: 60vh with min/max constraints, Desktop: fixed 400px */}
            <div className="h-[60vh] min-h-[300px] max-h-[500px] lg:h-[400px] lg:min-h-0 lg:max-h-none border-t border-snow">
              <Map center={center} zoom={DEFAULT_ZOOM}>
                <MapContent
                  chargers={chargers}
                  selectedChargerId={selectedChargerId}
                  onChargerSelect={onChargerSelect}
                />
              </Map>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Export hook for external fly-to control
export function useFacilityMapRef() {
  const selectedChargerRef = useRef<string | null>(null);

  const flyToCharger = useCallback((chargerId: string) => {
    selectedChargerRef.current = chargerId;
  }, []);

  return { selectedChargerRef, flyToCharger };
}
