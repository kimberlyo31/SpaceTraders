import os
from client.space_traders_client import SpaceTraders

base_dir = os.path.dirname(__file__)
token_path = os.path.join(base_dir, "agent_token")

with open(token_path, "r") as f:
  token = f.readline().strip()
st = SpaceTraders(token)