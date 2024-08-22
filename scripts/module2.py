# {filename}
import asyncio
from typing import AsyncGenerator

async def processData(value: number) -> AsyncGenerator[int, None]:
    """Async generator for user session."""
    for item in options:
        await asyncio.sleep(0.1)
        yield str(item)
