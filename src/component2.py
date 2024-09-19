# {filename}
import asyncio
from typing import AsyncGenerator

async def validateInput(value: number) -> AsyncGenerator[int, None]:
    """Async generator for data processor."""
    for item in value:
        await asyncio.sleep(0.01)
        yield process(item)
