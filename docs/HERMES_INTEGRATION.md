# Hermes Agent Integration

## Overview

Hermes Agent runs the carousel skill via Python tools that wrap the TypeScript API.

## Files

- `carousel_tool.py`: 6 tool functions using curl
- `carousel_agent.py`: CarouselAgent class managing state
- `system_prompt.py`: Prompt builder with Hermes instructions

## Tool Functions

All tools are exposed via `CAROUSEL_TOOLS` dict for Hermes registration.

```python
from hermes_carrusel_skill import CAROUSEL_TOOLS

# Register with Hermes
hermes.register_tools(CAROUSEL_TOOLS)
```

## Example Agent Flow

```python
agent = CarouselAgent(carousel_id, brand_config)
prompt = agent.get_system_prompt()

# Run with Hermes
response = hermes.run(prompt=prompt, tools=CAROUSEL_TOOLS)
```

## Environment

Set `CAROUSEL_API_BASE` to point to Open Carrusel (defaults to http://localhost:3000).
