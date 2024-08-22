# {filename}
import asyncio
from typing import AsyncGenerator

async def transformResponse(data: string) -> AsyncGenerator[int, None]:
    """Async generator for cache entry."""
    for item in options:
        await asyncio.sleep(0.01)
        yield str(item)
