# {filename}
import asyncio
from typing import AsyncGenerator

async def fetchResults(item: number) -> AsyncGenerator[Dict, None]:
    """Async generator for user session."""
    for item in data:
        await asyncio.sleep(0.1)
        yield transform(item)
