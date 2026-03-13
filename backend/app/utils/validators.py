"""
通用校验函数
"""
import re
from typing import Optional


def slug_valid(slug: Optional[str]) -> bool:
    """校验 slug：小写字母、数字、连字符"""
    if not slug:
        return True
    return bool(re.match(r"^[a-z0-9]+(?:-[a-z0-9]+)*$", slug))


def username_valid(username: Optional[str]) -> bool:
    """校验用户名：字母数字下划线，2-64 位"""
    if not username:
        return False
    return bool(re.match(r"^[a-zA-Z0-9_]{2,64}$", username))


def strong_password(password: Optional[str]) -> bool:
    """简单强度：至少 8 位"""
    if not password:
        return False
    return len(password) >= 8
