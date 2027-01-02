# Specification: Three-City Current Temperature Web App

## Overview
This change replaces the placeholder starter page with a TypeScript web application that displays current temperatures for three selected cities: Tokyo, London, and New York. The application serves an interactive web interface backed by an HTTP API, and includes automated test coverage.

## Stack
- Language: TypeScript 5.x compiled targeting ES2022.
- Runtime: Node.js 22 LTS.
- Server framework: Express 5.x for routing API requests and serving static web assets.
- Testing: Node.js native test runner (`node:test`) and assertion library (`node:assert`), with `supertest` for HTTP integration tests.
- Tooling: TypeScript compiler (`tsc`) for compilation and type checking, and ESLint for code style and linting.
- Container: Dockerfile using `node:22-alpine` as a base, running as user 10001 with no added privileges and binding to `$PORT`.

## User Interface
- The web page renders a header with the application title and an interactive main view containing three distinct city cards.
- The three cities displayed are Tokyo (Japan), London (United Kingdom), and New York (United States).
- Each city card displays the city name, country, and the current temperature value formatted with its unit symbol.
- A unit switch control allows the visitor to toggle temperature display between Celsius (°C) and Fahrenheit (°F). Switching units immediately updates the displayed values on all city cards.
- A refresh button allows visitors to fetch current temperatures manually. During a refresh, the button is disabled to prevent duplicate concurrent requests.
- While initial data loads, placeholder skeleton cards or a loading indicator are displayed.
- If loading temperature data fails, an error banner is shown with a retry button to fetch data again.
- The layout is responsive, providing readable presentation on both mobile and desktop screen sizes.

## API Specification
- `GET /`: Serves the application entry page with HTTP status 200.
- `GET /health`: Returns HTTP status 200 with JSON payload `{"status":"ok"}`.
- `GET /api/temperatures`: Returns HTTP status 200 with `Content-Type: application/json`. The payload contains an array of city objects:
  - `id`: A unique string identifier (`tokyo`, `london`, `new-york`).
  - `name`: The city name string (`Tokyo`, `London`, `New York`).
  - `country`: The country name string (`Japan`, `United Kingdom`, `United States`).
  - `temperatureC`: The current temperature number in Celsius.
  - `temperatureF`: The current temperature number in Fahrenheit, accurately converted from Celsius.
  - `updatedAt`: An ISO 8601 UTC timestamp string indicating when the temperature was recorded.

## Server Behavior and Edge Cases
- Port binding: The server listens on the port defined by the `PORT` environment variable, defaulting to port 3000 if `PORT` is not defined.
- Unknown routes: Requests to undefined API endpoints return HTTP status 404 with JSON payload `{"error":"Not Found"}`.
- Unsupported methods: Non-GET requests to `/api/temperatures` or `/health` return HTTP status 404 or 405.
- Data service reliability: The temperature service operates in-memory with realistic temperature readings, ensuring responses are fast, deterministic, and free from external network dependencies.
- Process termination: The server listens for SIGTERM and SIGINT signals to gracefully close open connections and shut down cleanly.

## Verification Checklist
- [ ] `npm ci` installs all dependencies according to the committed package lockfile.
- [ ] `npm run lint` passes with zero errors or warnings.
- [ ] `npm run build` compiles TypeScript files without errors into executable JavaScript.
- [ ] `npm test` runs automated tests and all tests pass.
- [ ] Integration tests verify that `GET /health` returns HTTP status 200 and `{"status":"ok"}`.
- [ ] Integration tests verify that `GET /api/temperatures` returns HTTP status 200 with an array of three cities, each having valid names, countries, and Celsius/Fahrenheit temperature numbers.
- [ ] Integration tests verify that temperature conversion between Celsius and Fahrenheit is mathematically accurate.
- [ ] Integration tests verify that requests to unknown routes return HTTP status 404.
- [ ] Integration tests verify that `GET /` returns HTTP status 200 and serves HTML containing the application title.
- [ ] Docker container builds and runs as user 10001, responding with HTTP status 200 on `$PORT` at the `/` and `/health` endpoints.

## Concerns
- External weather service connectivity: The sandbox proxy strictly limits outbound traffic to npm and PyPI registries, and projects in Pumphouse have no secrets for storing third-party API credentials. Calling an external weather API like OpenWeatherMap or Open-Meteo in this environment causes connection failures. To guarantee reliable operation and deterministic test execution, temperature data is provided by an internal in-memory service rather than external HTTP calls.
- City selection: The intent requests current temperatures for three cities without specifying them. Tokyo, London, and New York were selected to provide global geographic and time zone diversity.
- Automatic polling: The intent does not specify automated periodic background polling. To minimize unnecessary server load, temperatures are fetched on page load and on user demand via the refresh button.
