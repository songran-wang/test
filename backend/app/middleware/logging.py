"""
请求日志中间件
"""
import time
from typing import Callable

from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import Response


class LoggingMiddleware(BaseHTTPMiddleware):
    """记录请求方法、路径、状态码与耗时"""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        start = time.perf_counter()
        response = await call_next(request)
        duration = time.perf_counter() - start
        # 可接入 loguru 等
        print(f"[{request.method}] {request.url.path} -> {response.status_code} ({duration:.3f}s)")
        return response
