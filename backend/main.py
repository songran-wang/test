"""
极简后端：单文件 FastAPI，内存存储
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="简易 API", version="1.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

# 内存存储
items_db: list[dict] = [{"id": 1, "title": "示例事项"}]


class ItemCreate(BaseModel):
    title: str


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/items")
def list_items():
    return {"items": items_db}


@app.post("/api/items")
def add_item(item: ItemCreate):
    new_id = max((x["id"] for x in items_db), default=0) + 1
    items_db.append({"id": new_id, "title": item.title})
    return {"id": new_id, "title": item.title}
