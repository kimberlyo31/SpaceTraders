import { useState } from "react";
import ShipCard from "./ShipCard";
import ShipModal from "./ShipModal";
import { Ship, Waypoint } from "@/types";

interface Props {
  ships: Ship[];
  onScanWaypoints: (waypoints: Waypoint[]) => void;
  onShipsChanged: () => Promise<void>;
}

export default function FleetPanel({ ships, onScanWaypoints, onShipsChanged }: Props) {
  // Keep the symbol, not the ship object, so the modal shows fresh data after a refresh.
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const selectedShip = ships.find(s => s.symbol === selectedSymbol) ?? null;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Fleet</h1>

      {ships.length === 0 && <p className="text-sm opacity-75">No ships loaded.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ships.map((ship) => (
          <ShipCard
            key={ship.symbol}
            ship={ship}
            onClick={() => setSelectedSymbol(ship.symbol)}
          />
        ))}
      </div>

      {selectedShip && (
        <ShipModal
          ship={selectedShip}
          onClose={() => setSelectedSymbol(null)}
          onScan={onScanWaypoints}
          onShipChanged={onShipsChanged}
        />
      )}
    </div>
  );
}
