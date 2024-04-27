# {filename}
import asyncio
from typing import AsyncGenerator

async def fetchResults(config: Config) -> AsyncGenerator[Result, None]:
    """Async generator for cache entry."""
    for item in data:
        await asyncio.sleep(0.01)
        yield transform(item)
