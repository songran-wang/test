# Demo 前端项目

基于 **Vite + React 18 + TypeScript** 的单页应用，与同目录下的 FastAPI 后端配套使用。

## 技术栈

- **构建**: Vite 5
- **框架**: React 18
- **语言**: TypeScript
- **路由**: React Router 6
- **请求**: Axios
- **样式**: Tailwind CSS 3

## 项目结构

```
frontend/
├── src/
│   ├── api/           # API 封装（auth, users, items, categories, orders）
│   ├── components/     # 通用组件（Layout, Nav, Card, Button, Input, Pagination）
│   ├── contexts/      # AuthContext
│   ├── pages/         # 页面组件
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 快速开始

### 1. 安装依赖

```bash
cd frontend
npm install
```

### 2. 启动开发服务

```bash
npm run dev
```

默认访问 http://localhost:3000 。开发环境下已配置代理：`/api` 会转发到 `http://127.0.0.1:8000`，因此需先启动后端。

### 3. 构建

```bash
npm run build
```

产物在 `dist/`，可搭配任意静态服务器或后端托管。

## 页面说明

| 路径 | 说明 | 需登录 |
|------|------|--------|
| `/` | 首页 | 否 |
| `/login` | 登录 | 否 |
| `/register` | 注册 | 否 |
| `/items` | 商品列表 | 否 |
| `/items/:id` | 商品详情 | 否 |
| `/dashboard` | 控制台 | 是 |
| `/users` | 用户列表 | 是 |
| `/categories` | 分类管理 | 是 |
| `/orders` | 订单列表 | 是 |
| `/orders/:id` | 订单详情 | 是 |
| `/profile` | 个人资料 | 是 |

## 环境变量

可选。在项目根目录创建 `.env`：

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

不设置时默认通过 Vite 代理使用相对路径 `/api/v1`。

## 许可证

MIT
