import { useState } from "react";
import { Ship, Waypoint } from "@/types";
import { apiFetch, errorMessage } from "@/lib/api";

interface Props {
  ship: Ship;
  onClose: () => void;
  onScan: (waypoints: Waypoint[]) => void;
  onShipChanged: () => Promise<void>;
}

type Action = "dock" | "orbit" | "scan";

export default function ShipModal({ ship, onClose, onScan, onShipChanged }: Props) {
  const [busy, setBusy] = useState<Action | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const takeAction = async (action: Action) => {
    setBusy(action);
    setMessage(null);
    try {
      if (action === "scan") {
        const data = await apiFetch<{ waypoints?: Waypoint[] }>("/api/scan", { symbol: ship.symbol });
        const found = data.waypoints ?? [];
        onScan(found);
        setMessage(`Scan found ${found.length} waypoint(s). See the Waypoints tab.`);
      } else {
        await apiFetch("/api/" + action, { symbol: ship.symbol });
        setMessage(action === "dock" ? "Docked." : "In orbit.");
      }
      // Status, fuel and cooldowns can change after any action, so reload the fleet.
      await onShipChanged();
    } catch (err) {
      setMessage(`${action} failed: ${errorMessage(err)}`);
    } finally {
      setBusy(null);
    }
  };

  const status = ship.nav?.status;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60">
      <div className="bg-gray-900 p-6 rounded-xl max-w-lg w-full">
        <button className="float-right" onClick={onClose}>✕</button>
        <h2 className="text-xl font-bold mb-4">{ship.symbol}</h2>

        <div className="space-y-2 text-sm">
          <p><strong>Role:</strong> {ship.registration?.role}</p>
          <p><strong>Status:</strong> {status}</p>
          <p><strong>Location:</strong> {ship.nav?.waypointSymbol}</p>
          <p>
            <strong>Fuel:</strong> {ship.fuel?.current}/{ship.fuel?.capacity}
          </p>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            className="bg-blue-600 px-4 py-2 rounded disabled:opacity-50"
            disabled={busy !== null || status === "DOCKED"}
            onClick={() => takeAction("dock")}
          >
            {busy === "dock" ? "Docking…" : "Dock"}
          </button>

          <button
            className="bg-purple-600 px-4 py-2 rounded disabled:opacity-50"
            disabled={busy !== null || status === "IN_ORBIT"}
            onClick={() => takeAction("orbit")}
          >
            {busy === "orbit" ? "Orbiting…" : "Orbit"}
          </button>

          <button
            className="bg-green-600 px-4 py-2 rounded disabled:opacity-50"
            disabled={busy !== null}
            onClick={() => takeAction("scan")}
          >
            {busy === "scan" ? "Scanning…" : "Scan"}
          </button>
        </div>

        {message && <p className="mt-4 text-sm opacity-90">{message}</p>}
      </div>
    </div>
  );
}
