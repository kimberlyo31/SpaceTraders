import { useState } from "react";
import { Waypoint } from "@/types";
import { apiFetch, errorMessage } from "@/lib/api";

interface Props {
  waypoint: Waypoint;
  onClose: () => void;
}

export default function WaypointModal({ waypoint, onClose }: Props) {
  const [shipyardShips, setShipyardShips] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const traits = waypoint.traits ?? [];
  const orbitals = waypoint.orbitals ?? [];
  const hasShipyard = traits.some(t => t.symbol === "SHIPYARD");

  const getShipyardShips = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch<{ availableShips?: { type: string }[] }>(
        "/api/getShipyardShips",
        { waypointSymbol: waypoint.symbol, systemSymbol: waypoint.systemSymbol },
      );
      setShipyardShips((data.availableShips ?? []).map(s => s.type));
    } catch (err) {
      setError(`Could not load shipyard: ${errorMessage(err)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60">
      <div className="bg-gray-900 p-6 rounded-xl max-w-lg w-full">
        <button className="float-right" onClick={onClose}>✕</button>
        <h2 className="text-xl font-bold mb-4">{waypoint.symbol}</h2>

        <div className="space-y-2 text-sm">
          <p><strong>Type:</strong> {waypoint.type}</p>
          <p><strong>Traits:</strong> {traits.map(t => t.symbol).join(", ") || "none"}</p>
          <p><strong>Orbitals:</strong> {orbitals.map(o => o.symbol).join(", ") || "none"}</p>
          <p><strong>X,Y:</strong> {waypoint.x},{waypoint.y}</p>
        </div>
        {hasShipyard && (
          <button
            onClick={getShipyardShips}
            disabled={loading || !!shipyardShips}
            className="mt-5 w-full rounded py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50"
          >
            {loading ? "Loading…" : "View Available Ships"}
          </button>
        )}
        {shipyardShips && (
          <p className="mt-3 text-sm">
            <strong>Available Ships:</strong> {shipyardShips.join(", ") || "none"}
          </p>
        )}
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      </div>
    </div>
  );
}
