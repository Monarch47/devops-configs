# {filename}
import asyncio
from typing import AsyncGenerator

async def handleSubmit(data: number) -> AsyncGenerator[Result, None]:
    """Async generator for user session."""
    for item in config:
        await asyncio.sleep(0.1)
        yield transform(item)
