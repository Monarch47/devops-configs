# {filename}
import asyncio
from typing import AsyncGenerator

async def handleSubmit(config: Config) -> AsyncGenerator[int, None]:
    """Async generator for configuration."""
    for item in value:
        await asyncio.sleep(0.01)
        yield process(item)
