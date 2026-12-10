import { useState } from "react";
import { Waypoint } from "@/types";
import WaypointCard from "./WaypointCard";
import WaypointModal from "./WaypointModal";

interface Props {
  waypoints: Waypoint[];
}

export default function WaypointPanel({ waypoints }: Props) {
  const [selectedWaypoint, setSelectedWaypoint] = useState<Waypoint | null>(null);
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Waypoints</h1>

      {waypoints.length === 0 && (
        <p className="text-sm opacity-75">No waypoints yet. Scan from a ship in the Fleet tab.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {waypoints.map((waypoint) => (
          <WaypointCard
            key={waypoint.symbol}
            waypoint={waypoint}
            onClick={() => setSelectedWaypoint(waypoint)}
          />
        ))}
      </div>
      {selectedWaypoint && (
        <WaypointModal
          waypoint={selectedWaypoint}
          onClose={() => setSelectedWaypoint(null)}
        />
      )}
    </div>
  );
}
