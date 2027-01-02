# Working on temperature-typescript

This project is a TypeScript web application that serves current temperatures for three cities (Tokyo, London, and New York) with interactive unit switching between Celsius and Fahrenheit.

## Contract with Pumphouse

- `Dockerfile` builds one image that serves HTTP on `$PORT`. It runs as user 10001 with no added privileges.
- `pumphouse.yaml` names the `setup`, `lint`, `test`, and `build` commands and the `health` path.
- A project with dependencies commits a lockfile. The setup command and the `Dockerfile` both install exactly what it lists (`package-lock.json` and `npm ci`).
- `.github/workflows/` belongs to Pumphouse and cannot be changed here.

## Conventions

- Language and runtime: TypeScript 5.x/6.x compiled targeting ES2022 on Node.js.
- Framework: Express 5.x serving API routes (`/health`, `/api/temperatures`) and static files from `public/`.
- Testing: Node's native test runner (`node:test`) and assertion library (`node:assert`) alongside `supertest` for HTTP integration tests.
- Linting: ESLint flat config (`eslint.config.js`) using `@eslint/js` and `typescript-eslint`.
- Temperature service: City temperature readings are stored in-memory in `src/temperatures.ts` because sandbox network proxies restrict external weather API requests.

## Known mistakes

- Outbound network requests to external weather APIs fail due to sandbox proxy restrictions. Keep data self-contained in the service.
- When compiling TypeScript with CommonJS output, ensure `tsconfig.json` specifies `"types": ["node"]` so that node built-in modules (`node:test`, `node:assert`, etc.) resolve properly.
- Styling a container with `display: flex` overrides the HTML `hidden` attribute due to CSS rule specificity. Ensure `[hidden] { display: none !important; }` or specific class `[hidden]` selectors are included in CSS, and explicitly toggle `style.display` when hiding or displaying alert/error banners.
