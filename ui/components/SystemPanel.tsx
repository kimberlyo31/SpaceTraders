import { System } from "@/types";

interface Props {
  systems: System[];
}

export default function SystemPanel({ systems }: Props) {
  return (
    <div className="w-[400px] panel-glass border-l border-pink-400/25 glow-magenta overflow-y-auto">
      <h2 className="text-xl font-bold mb-4 text-pink-300 p-4 border-b border-pink-300/20">
        SYSTEMS
      </h2>
      {systems.length === 0 && <p className="px-4 text-sm opacity-75">No systems loaded yet.</p>}
      <div className="flex flex-col divide-y divide-pink-300/10">
        {systems.map((system) => (
          <button
            key={system.symbol}
            className="p-4 hover:bg-pink-400/10 hover:text-pink-200 transition text-left text-lg"
          >
            {system.symbol}
          </button>
        ))}
      </div>
    </div>
  );
}
