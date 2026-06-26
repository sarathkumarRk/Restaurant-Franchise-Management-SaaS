from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import (
    Base,
    engine
)

import app.models

from app.routes.auth import router as auth_router
from app.routes.franchises import router as franchise_router
from app.routes.branches import router as branch_router
from app.routes.employees import router as employee_router
from app.routes.menu_categories import router as menu_category_router
from app.routes.menu_items import router as menu_item_router
from app.routes.inventory import router as inventory_router
from app.routes.orders import router as order_router
from app.routes.uploads import router as upload_router
from app.routes.subscriptions import router as subscription_router
from app.routes.dashboard import router as dashboard_router
from app.routes.payments import router as payments_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Restaurant Franchise SaaS"
)

# ---------------- CORS ---------------- #

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------- Routers --------------- #

app.include_router(auth_router)
app.include_router(franchise_router)
app.include_router(branch_router)
app.include_router(employee_router)
app.include_router(menu_category_router)
app.include_router(menu_item_router)
app.include_router(inventory_router)
app.include_router(order_router)
app.include_router(upload_router)
app.include_router(subscription_router)
app.include_router(payments_router)
app.include_router(dashboard_router)

# --------------- Home ----------------- #

@app.get("/")
def home():

    return {
        "message": "Restaurant Franchise SaaS API"
    }