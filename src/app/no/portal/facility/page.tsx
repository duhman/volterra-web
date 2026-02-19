"use client";

import { useState, useMemo, memo } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Power,
  Battery,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Search,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { usePortalAuth } from "@/components/portal/PortalAuthContext";
import { FacilityMap } from "@/components/portal/FacilityMap";
import {
  FilterChip,
  FilterChipGroup,
  Breadcrumb,
  toast,
  useConfirmDialog,
} from "@/components/portal/ui";
import type { Charger } from "@/lib/portal/mock-data";
import { cn } from "@/lib/utils";

type FilterType = "all" | "private" | "shared" | "online" | "offline";

interface ChargerCardProps {
  charger: Charger;
  onToggleStatus: (id: string) => void;
  onShowOnMap?: (id: string) => void;
}

const ChargerCard = memo(function ChargerCard({
  charger,
  onToggleStatus,
  onShowOnMap,
}: ChargerCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="portal-card p-5 relative"
    >
      {/* Header with badge positioned to avoid clipping */}
      <div className="flex items-start justify-between mb-4 gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
              charger.status === "online"
                ? "bg-green-100 text-green-600"
                : "bg-red-100 text-red-600",
            )}
          >
            <Zap className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-dark truncate">
              {charger.name}
            </h3>
            <p className="text-sm text-dark/60 truncate">
              {charger.serialNumber}
            </p>
          </div>
        </div>
        {/* Badge positioned with proper spacing to avoid clipping */}
        <span
          className={cn(
            "text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0",
            "whitespace-nowrap",
            charger.type === "private"
              ? "bg-muted/10 text-muted"
              : "bg-sea/10 text-sea",
          )}
        >
          {charger.type === "private" ? "Privat" : "Delt"}
        </span>
      </div>

      {/* Details section with consistent spacing */}
      <div className="space-y-2.5 mb-4">
        <div className="flex items-center gap-2 text-sm text-dark/60">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{charger.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-dark/60">
          <Battery className="w-4 h-4 flex-shrink-0" />
          <span>{charger.power} kW</span>
        </div>
        {charger.lastUsed && (
          <div className="flex items-center gap-2 text-sm text-dark/60">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>
              Sist brukt:{" "}
              {new Date(charger.lastUsed).toLocaleDateString("nb-NO")}
            </span>
          </div>
        )}
      </div>

      {/* Bottom action area - prevent overlap with proper spacing */}
      <div className="flex items-center pt-4 border-t border-snow gap-4 overflow-hidden">
        {/* Status section - separate from actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {charger.status === "online" ? (
            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
          )}
          <span
            className={cn(
              "text-sm font-medium whitespace-nowrap",
              charger.status === "online" ? "text-green-600" : "text-red-600",
            )}
          >
            {charger.status === "online" ? "Tilkoblet" : "Frakoblet"}
          </span>
        </div>

        {/* Spacer to push actions to the right */}
        <div className="flex-1 min-w-2" />

        {/* Actions section - separate from status */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {charger.coordinates && onShowOnMap && (
            <button
              onClick={() => onShowOnMap(charger.id)}
              className="text-xs text-sea hover:text-sea/80 font-medium flex items-center gap-1.5 whitespace-nowrap"
              aria-label="Vis på kart"
            >
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Vis på kart</span>
            </button>
          )}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xs text-dark/60 whitespace-nowrap">
              {charger.status === "online" ? "Deaktiver" : "Aktiver"}
            </span>
            <Switch
              checked={charger.status === "online"}
              onCheckedChange={() => onToggleStatus(charger.id)}
              aria-label={
                charger.status === "online"
                  ? "Deaktiver lader"
                  : "Aktiver lader"
              }
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function FacilityPage() {
  const { facility, updateChargerStatus } = usePortalAuth();
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [selectedChargerId, setSelectedChargerId] = useState<string | null>(
    null,
  );

  // Confirm dialog for taking charger offline
  const { confirm, ConfirmDialogComponent } = useConfirmDialog();

  // Memoize filtered chargers to avoid recalculation on unrelated state changes
  const filteredChargers = useMemo(() => {
    return facility.chargers.filter((charger) => {
      // Search filter
      if (search) {
        const searchLower = search.toLowerCase();
        if (
          !charger.name.toLowerCase().includes(searchLower) &&
          !charger.serialNumber.toLowerCase().includes(searchLower) &&
          !charger.location.toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }

      // Type/status filter
      switch (filter) {
        case "private":
          return charger.type === "private";
        case "shared":
          return charger.type === "shared";
        case "online":
          return charger.status === "online";
        case "offline":
          return charger.status === "offline";
        default:
          return true;
      }
    });
  }, [facility.chargers, filter, search]);

  // Memoize stats calculation
  const stats = useMemo(
    () => ({
      total: facility.chargers.length,
      private: facility.chargers.filter((c) => c.type === "private").length,
      shared: facility.chargers.filter((c) => c.type === "shared").length,
      online: facility.chargers.filter((c) => c.status === "online").length,
      offline: facility.chargers.filter((c) => c.status === "offline").length,
    }),
    [facility.chargers],
  );

  const handleToggleStatus = async (id: string) => {
    const charger = facility.chargers.find((c) => c.id === id);
    if (!charger) return;

    const newStatus = charger.status === "online" ? "offline" : "online";

    // Confirm before taking offline
    if (newStatus === "offline") {
      const confirmed = await confirm({
        title: "Deaktiver lader?",
        description: `Er du sikker på at du vil deaktivere ${charger.name}? Laderen vil ikke være tilgjengelig for bruk.`,
        confirmLabel: "Deaktiver",
        variant: "destructive",
      });

      if (!confirmed) return;
    }

    updateChargerStatus(id, newStatus);

    // Show toast notification
    if (newStatus === "online") {
      toast.success(`${charger.name} er nå aktivert`);
    } else {
      toast.success(`${charger.name} er nå deaktivert`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Header */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl lg:text-3xl font-bold text-dark"
        >
          Ladere
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Administrer og overvåk ladere på {facility.name}
        </motion.p>
      </div>

      {/* Summary Cards - using portal-card for hover effects */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="portal-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-muted" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">{stats.total}</p>
              <p className="text-xs text-dark/60">Totalt</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="portal-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Power className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">{stats.online}</p>
              <p className="text-xs text-dark/60">Tilkoblet</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="portal-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">
                {stats.offline}
              </p>
              <p className="text-xs text-dark/60">Frakoblet</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="portal-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sea/10 flex items-center justify-center">
              <Battery className="w-5 h-5 text-sea" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark">
                {facility.energy.utilizationPercent}%
              </p>
              <p className="text-xs text-dark/60">Utnyttelse</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Facility Map */}
      <FacilityMap
        chargers={facility.chargers}
        selectedChargerId={selectedChargerId}
        onChargerSelect={(charger) => setSelectedChargerId(charger.id)}
      />

      {/* Filters & Search */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col lg:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark/60" />
          <Input
            placeholder="Søk etter lader..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <FilterChipGroup
          value={filter}
          onChange={(v) => setFilter(v as FilterType)}
        >
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-dark/60 flex-shrink-0" />
            <FilterChip
              active={filter === "all"}
              onClick={() => setFilter("all")}
              count={stats.total}
            >
              Alle
            </FilterChip>
            <FilterChip
              active={filter === "private"}
              onClick={() => setFilter("private")}
              count={stats.private}
            >
              Private
            </FilterChip>
            <FilterChip
              active={filter === "shared"}
              onClick={() => setFilter("shared")}
              count={stats.shared}
            >
              Delte
            </FilterChip>
            <FilterChip
              active={filter === "online"}
              onClick={() => setFilter("online")}
              count={stats.online}
            >
              Tilkoblet
            </FilterChip>
            <FilterChip
              active={filter === "offline"}
              onClick={() => setFilter("offline")}
              count={stats.offline}
            >
              Frakoblet
            </FilterChip>
          </div>
        </FilterChipGroup>
      </motion.div>

      {/* Charger Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChargers.map((charger, index) => (
          <motion.div
            key={charger.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (index % 6) }}
          >
            <ChargerCard
              charger={charger}
              onToggleStatus={handleToggleStatus}
              onShowOnMap={setSelectedChargerId}
            />
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredChargers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 rounded-full bg-snow flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-dark/60" />
          </div>
          <h3 className="text-lg font-semibold text-dark mb-2">
            Ingen ladere funnet
          </h3>
          <p className="text-dark/60">
            Prøv å endre søk eller filter for å se flere ladere
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setFilter("all");
              setSearch("");
            }}
            className="mt-4"
          >
            Nullstill filter
          </Button>
        </motion.div>
      )}

      {/* Confirm Dialog for deactivating chargers */}
      <ConfirmDialogComponent />
    </div>
  );
}
