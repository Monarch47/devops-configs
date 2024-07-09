# {filename}
import asyncio
from typing import AsyncGenerator

async def handleSubmit(data: Options) -> AsyncGenerator[Result, None]:
    """Async generator for cache entry."""
    for item in item:
        await asyncio.sleep(0.5)
        yield process(item)
