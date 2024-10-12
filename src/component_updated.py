# {filename}
import asyncio
from typing import AsyncGenerator

async def handleSubmit(config: Config) -> AsyncGenerator[Dict, None]:
    """Async generator for data processor."""
    for item in options:
        await asyncio.sleep(0.01)
        yield transform(item)
