from fastapi import APIRouter
from pydantic import BaseModel
import setup
router = APIRouter()

class ShipRequest(BaseModel):
  symbol: str
  
class WaypointRequest(BaseModel):
  systemSymbol: str
  waypointSymbol: str

@router.get("/api/ships")
def get_ships():
  return setup.st.ship.list_ships()

@router.get("/api/refresh")
def refresh_data():
    return {"ships": setup.st.ship.list_ships(), "contracts": setup.st.agent.get_my_agent()}

@router.post("/api/orbit")
def orbit_ship(req: ShipRequest):
    result = setup.st.ship.orbit_ship(req.symbol)  # however your client works
    return {"status": "ok", "response": result}
  
@router.post("/api/dock")
def docK_ship(req: ShipRequest):
    result = setup.st.ship.dock_ship(req.symbol)  # however your client works
    return {"status": "ok", "response": result}
  
@router.post("/api/scan")
def scan_system(req: ShipRequest):
    # Example: call your SpaceTraders client
    try:
        result = setup.st.ship.scan_waypoints(req.symbol)
        waypoints = list(result.get("waypoints",[])) if isinstance(result, dict) else []
        return {"status": "ok", "waypoints": waypoints}
    except Exception as e:
        # Log the error so you know what went wrong
        print("Error in scan_ship:", e)
        raise
      
@router.post("/api/getShipyardShips")
def get_shipyard_ships(req: WaypointRequest):
  result = setup.st.systems.get_shipyard(req.systemSymbol, req.waypointSymbol)
  ships = list(result.get("shipTypes",[]))
  return {"status": "ok", "availableShips": ships}