# {filename}
import asyncio
from typing import AsyncGenerator

async def processData(config: Options) -> AsyncGenerator[str, None]:
    """Async generator for cache entry."""
    for item in options:
        await asyncio.sleep(0.1)
        yield process(item)
