# Build Plan: Three-City Current Temperature Web App

This build plan outlines the implementation steps to replace the static starter page with a TypeScript Express web application that serves current temperatures for Tokyo, London, and New York.

## Files

- `.dockerignore`: ignores build artifacts, local node modules, and repository metadata during Docker builds.
- `.gitignore`: ignores dependency directories, build output, logs, and cache files.
- `AGENTS.md`: documents repository conventions and available npm scripts for future changes.
- `Dockerfile`: packages the application into a lightweight container running as user 10001 and listening on `$PORT`.
- `eslint.config.js`: configures ESLint rules for TypeScript source and test files.
- `package.json`: specifies project metadata, runtime dependencies, development tools, and lifecycle scripts.
- `package-lock.json`: records exact dependency versions for deterministic builds across environments.
- `public/app.js`: handles client-side data fetching, card rendering, temperature unit conversion toggling, and error retry logic.
- `public/index.html`: defines the semantic HTML structure for the web interface, controls, and city cards.
- `public/style.css`: provides responsive styling, card layouts, loading skeletons, and interactive control states.
- `pumphouse.yaml`: sets up lifecycle commands for `setup`, `lint`, `test`, `build`, and the `health` check endpoint.
- `src/app.ts`: defines the Express application, middleware, API endpoints, static file serving, and error handling.
- `src/server.ts`: initializes the HTTP server on `$PORT` and manages graceful shutdown signals.
- `src/temperatures.ts`: provides in-memory temperature readings for the three cities and conversion utility functions.
- `src/types.ts`: declares TypeScript interfaces and types for temperature records and API responses.
- `test/app.test.ts`: integration tests for HTTP routes, status codes, headers, and error responses.
- `test/temperatures.test.ts`: unit tests for data consistency, city record fields, and temperature conversion mathematics.
- `tsconfig.json`: configures TypeScript compilation options, target ES version, module resolution, and strict typing.

## Order of Work

### Step 1: Project configuration and dependencies
Create `.gitignore`, `.dockerignore`, `package.json`, `tsconfig.json`, and `eslint.config.js`. Install runtime dependencies (`express`) and development dependencies (`typescript`, `@types/node`, `@types/express`, `supertest`, `@types/supertest`, `eslint`, `@eslint/js`, `typescript-eslint`). Verify that `package-lock.json` is generated.
Test: Run `npm run lint` and `npm run build` to confirm toolchain configuration works cleanly without errors.

### Step 2: Temperature data types and service logic
Implement `src/types.ts` defining data structures for city temperatures. Implement `src/temperatures.ts` containing realistic current temperature data for Tokyo, London, and New York, alongside Celsius-to-Fahrenheit conversion utilities. Write unit tests in `test/temperatures.test.ts` validating data structures, non-empty fields, and accurate temperature conversion.
Test: Run `npm run build && node --test dist/test/temperatures.test.js` and verify that all unit tests pass.

### Step 3: Express application and API endpoints
Implement `src/app.ts` configuring Express with static file serving from `public`, `GET /health` returning `{"status":"ok"}`, `GET /api/temperatures` returning the city array, and 404 handlers for unknown routes. Implement `src/server.ts` to bind the application to `$PORT` (defaulting to 3000) and register process signal listeners for graceful shutdown. Write integration tests in `test/app.test.ts` using `supertest`.
Test: Run `npm run build && node --test dist/test/app.test.js` and verify that all HTTP endpoints and status codes pass assertions.

### Step 4: Client interface and styling
Update `public/index.html` with accessible semantic markup including the header, temperature unit switcher (°C / °F), refresh button, error container, and city card list. Create `public/style.css` with responsive grid layouts, card designs, and button styles. Create `public/app.js` to fetch temperature data from `/api/temperatures`, render city cards dynamically, toggle units between Celsius and Fahrenheit, and handle refresh/error retry states.
Test: Run `npm test` to ensure integration tests verifying static file delivery of `GET /` pass, and inspect client code with `npm run lint`.

### Step 5: Pumphouse workflow and containerization
Update `Dockerfile` to compile TypeScript and run the application as user 10001 binding to `$PORT`. Update `pumphouse.yaml` with the configured lifecycle commands and `/health` check path. Update `AGENTS.md` with project conventions.
Test: Run `npm ci`, `npm run lint`, `npm test`, and `npm run build` in sequence to verify the complete verification pipeline passes.

## Risks

- Port and permission issues in container runtime: The container must run as user 10001 without root privileges and bind to whatever `$PORT` is provided by the environment. Mitigation: Ensure file ownership belongs to user 10001, configure the server to bind to `0.0.0.0`, and fallback to port 3000 when `$PORT` is not set.
- Network proxy restrictions blocking external API requests: External weather APIs fail due to network proxy restrictions in this environment. Mitigation: Use the self-contained in-memory temperature service specified in the design rather than third-party network requests.
- Floating-point rounding discrepancies in temperature conversions: Inconsistent decimal rounding could cause Celsius and Fahrenheit displays to mismatch. Mitigation: Apply explicit rounding to one decimal place in conversion helpers and verify calculations with unit tests.
- UI race conditions during concurrent requests: Users repeatedly clicking the refresh button could trigger duplicate network requests or inconsistent UI state. Mitigation: Disable the refresh button and show a loading indicator until the active fetch request completes.
