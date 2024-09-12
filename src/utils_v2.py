# {filename}
import asyncio
from typing import AsyncGenerator

async def processData(item: number) -> AsyncGenerator[str, None]:
    """Async generator for user session."""
    for item in data:
        await asyncio.sleep(0.01)
        yield str(item)
