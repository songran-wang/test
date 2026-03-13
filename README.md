# 简易前后端项目

## 结构

- **后端**：`backend/main.py`（单文件 FastAPI，内存存储）
- **前端**：`frontend/src/App.tsx` + `main.tsx`（单页待办）

## 启动

**后端**（终端 1）：
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

**前端**（终端 2）：
```bash
cd frontend
npm install
npm run dev
```

浏览器打开 http://localhost:3000 ，前端会通过 Vite 代理访问 http://localhost:8000 的 `/api`。
