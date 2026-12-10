// Shapes of the SpaceTraders API objects the backend passes through to the UI.
// Only the fields the UI reads are listed; add more as new screens need them.

export interface ShipNav {
  systemSymbol: string;
  waypointSymbol: string;
  status: "IN_TRANSIT" | "IN_ORBIT" | "DOCKED";
  flightMode: string;
}

export interface Ship {
  symbol: string;
  registration: {
    name: string;
    factionSymbol: string;
    role: string;
  };
  nav: ShipNav;
  fuel: {
    current: number;
    capacity: number;
  };
  cargo?: {
    capacity: number;
    units: number;
  };
}

export interface ContractDeliverGood {
  tradeSymbol: string;
  destinationSymbol: string;
  unitsRequired: number;
  unitsFulfilled: number;
}

export interface Contract {
  id: string;
  factionSymbol: string;
  type: string;
  terms: {
    deadline: string;
    payment: {
      onAccepted: number;
      onFulfilled: number;
    };
    deliver?: ContractDeliverGood[];
  };
  accepted: boolean;
  fulfilled: boolean;
  deadlineToAccept?: string;
}

export interface WaypointTrait {
  symbol: string;
  name: string;
  description: string;
}

export interface Waypoint {
  symbol: string;
  type: string;
  systemSymbol: string;
  x: number;
  y: number;
  orbitals?: { symbol: string }[];
  traits?: WaypointTrait[];
}

export interface System {
  symbol: string;
  sectorSymbol?: string;
  type?: string;
  x?: number;
  y?: number;
}
