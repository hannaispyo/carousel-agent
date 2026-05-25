# Integration Tests

This directory contains integration tests for the carousel skill across all frameworks.

## TypeScript/Node Integration Tests

Located in `carrusel-skill/src/carousel.integration.test.ts`

Run with:
```bash
cd carrusel-skill
npm test
```

Tests validate:
- Carousel creation with different aspect ratios (1:1, 4:5, 9:16)
- Slide operations (create, update, delete)
- Carousel metadata (caption, hashtags)
- Export functionality

**Note:** Tests require the Carousel API to be running on `http://localhost:3000` (or `CAROUSEL_API_BASE` env var)

## Python/Hermes Integration Tests

Located in `hermes-integration.test.py`

Run with:
```bash
python3 tests/hermes-integration.test.py
```

Tests validate:
- Carousel tool module structure and tool registry
- System prompt generation from brand config
- Tool function signatures and capabilities

**Note:** Python tests do not require the API to be running for basic validation.

## Test Results

- TypeScript: Fails when API not running (expected for integration tests)
- Python: Passes module validation; gracefully handles missing API

Both test suites can run independently and validate their respective framework implementations.
