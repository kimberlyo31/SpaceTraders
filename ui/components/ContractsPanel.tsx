import { useState } from "react";
import { Contract } from "@/types";
import ContractCard from "./ContractCard";
import ContractModal from "./ContractModal";

interface Props {
  contracts: Contract[];
}

export default function ContractsPanel({ contracts }: Props) {
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Contracts</h1>

      {contracts.length === 0 && <p className="text-sm opacity-75">No contracts loaded.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {contracts.map((contract) => (
          <ContractCard
            key={contract.id}
            contract={contract}
            onClick={() => setSelectedContract(contract)}
          />
        ))}
      </div>
      {selectedContract && (
        <ContractModal
          contract={selectedContract}
          onClose={() => setSelectedContract(null)}
        />
      )}
    </div>
  );
}
