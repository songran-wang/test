# 简易后端（单文件）

```bash
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

- `GET /api/health` 健康检查
- `GET /api/items` 列表
- `POST /api/items` 添加（body: `{"title": "xxx"}`）
