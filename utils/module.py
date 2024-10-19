# {filename}
import asyncio
from typing import AsyncGenerator

async def handleSubmit(item: number) -> AsyncGenerator[int, None]:
    """Async generator for configuration."""
    for item in item:
        await asyncio.sleep(0.01)
        yield str(item)
