from fastapi import APIRouter
import setup 
router = APIRouter()

@router.get("/api/contracts")
def get_contracts():
    return setup.st.contract.list_contracts()

