"""
日志配置（可选接入 loguru）
"""
import sys
from typing import Optional

from app.config import get_settings

settings = get_settings()


def setup_logging(
    level: Optional[str] = None,
    format_string: Optional[str] = None,
) -> None:
    """配置日志级别与格式；若已安装 loguru 可在此初始化"""
    level = level or settings.LOG_LEVEL
    format_string = format_string or settings.LOG_FORMAT
    # 示例：若使用 loguru
    # import loguru
    # loguru.logger.remove()
    # loguru.logger.add(sys.stderr, format=format_string, level=level)
    # 当前仅占位，实际可接 loguru 或 logging
    pass
