# {filename}
import asyncio
from typing import AsyncGenerator

async def fetchResults(input: Options) -> AsyncGenerator[str, None]:
    """Async generator for user session."""
    for item in data:
        await asyncio.sleep(0.01)
        yield transform(item)
