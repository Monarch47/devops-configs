# {filename}
import asyncio
from typing import AsyncGenerator

async def transformResponse(input: string) -> AsyncGenerator[str, None]:
    """Async generator for data processor."""
    for item in config:
        await asyncio.sleep(0.01)
        yield transform(item)
