"use client"
import { useCallback, useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import FleetPanel from "@/components/FleetPanel";
import ContractsPanel from "@/components/ContractsPanel";
import SystemPanel from "@/components/SystemPanel";
import WaypointPanel from "@/components/WaypointPanel";
import { Contract, Ship, System, Waypoint } from "@/types";
import { apiFetchList, errorMessage } from "@/lib/api";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("fleet");
  const [ships, setShips] = useState<Ship[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [systems] = useState<System[]>([]);
  const [waypoints, setWaypoints] = useState<Waypoint[]>([]);
  const [error, setError] = useState<string | null>(null);
  // Keep earlier errors visible when several requests fail at once.
  const addError = (msg: string) => setError(prev => (prev ? `${prev}\n${msg}` : msg));

  const loadShips = useCallback(async () => {
    try {
      setShips(await apiFetchList<Ship>("/api/ships"));
    } catch (err) {
      addError(`Could not load ships: ${errorMessage(err)}`);
    }
  }, []);

  const loadContracts = useCallback(async () => {
    try {
      setContracts(await apiFetchList<Contract>("/api/contracts"));
    } catch (err) {
      addError(`Could not load contracts: ${errorMessage(err)}`);
    }
  }, []);

  useEffect(() => {
    // Initial load. The state updates happen after the fetches resolve, not synchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadShips();
    loadContracts();
  }, [loadShips, loadContracts]);

  const handleScanWaypoints = (scanned: Waypoint[]) => {
    setWaypoints(prev => {
      const existing = new Set(prev.map(w => w.symbol));
      const newOnes = scanned.filter(w => !existing.has(w.symbol));
      return [...prev, ...newOnes];
    });
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-black via-gray-900 to-black text-gray-100">
      <Sidebar active={activeSection} onSelect={setActiveSection} />

      <main className="flex-1 overflow-y-auto">
        {error && (
          <div className="m-4 flex items-start justify-between gap-4 rounded-lg border border-red-500/40 bg-red-950/60 p-3 text-sm text-red-200">
            <span className="whitespace-pre-line">{error}</span>
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        {activeSection === "fleet" && (
          <FleetPanel
            ships={ships}
            onScanWaypoints={handleScanWaypoints}
            onShipsChanged={loadShips}
          />
        )}

        {activeSection === "contracts" && <ContractsPanel contracts={contracts} />}

        {activeSection === "systems" && <SystemPanel systems={systems} />}

        {activeSection === "waypoints" && <WaypointPanel waypoints={waypoints} />}

        {activeSection === "agent" && (
          <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Agent</h1>
            <p className="text-sm opacity-75">Not hooked up to the backend yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}
