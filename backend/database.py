
import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb://127.0.0.1:27017/"
)

# Connect MongoDB
mongo_client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=5000
)

# Database
db = mongo_client["Sports_Event_Register"]

# Collections
users = db["users"]

# Test connection
try:
    mongo_client.admin.command("ping")
    print("MongoDB Connected Successfully!")
except Exception as e:
    print("MongoDB Connection Error:", e)
