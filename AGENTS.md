# Repository Guidelines

## Project Structure & Module Organization

This repository is a full-stack course review application. `client/` contains the React and TypeScript frontend: pages are in `client/src/pages/`, shared UI in `client/src/components/`, and auth/search contexts and hooks in `client/src/utils/`. Browser tests live in `client/cypress/e2e/`. `server/` contains the Express API, with endpoints in `routes/`, Mongoose schemas in `models/`, and database, Passport, and upload setup in `config/`. Uploaded images are served from `server/public/images/`.

## Build, Test, and Development Commands

Run commands from the corresponding package directory:

- `cd client; npm install` installs frontend dependencies.
- `cd client; npm run dev` starts the Vite development server.
- `cd client; npm run build` type-checks and builds the frontend.
- `cd client; npm run lint` runs ESLint on TypeScript and TSX files.
- `cd client; npx cypress open` opens interactive browser tests; `npx cypress run` runs them headlessly.
- `cd server; npm install` installs API dependencies; `node index.js` starts the API.

The server's `npm test` script is currently a placeholder that exits with an error. Cypress flows may require the API, database, and local configuration to be running.

## Coding Style & Naming Conventions

Follow existing React/TypeScript and CommonJS server conventions. Use two spaces for indentation, semicolons, and single quotes where consistent with nearby code. Name React components and pages in PascalCase (for example, `CommentBox.tsx`), hooks with a `use` prefix, and server route/model files in lowercase. Keep route handling in `server/routes/` and schemas in `server/models/`.

## Testing Guidelines

Add or update Cypress end-to-end specs under `client/cypress/e2e/`, using descriptive names such as `search.spec.cy.js`. Cover user-visible workflows when changing login, search, reviews, or course pages. Run the relevant Cypress spec and `npm run build` from `client/` when practical. No server unit-test framework or coverage threshold is configured.

## Commit & Pull Request Guidelines

Recent commits use short, direct descriptions, often lowercase (for example, `de01e9e change displayName functionality`). Keep subjects concise and focused; imperative wording is preferred. Pull requests should describe the user-facing change, link related issues, list validation performed, and include screenshots for visual frontend changes. Mention required environment or database changes.

## Security & Configuration

Keep credentials and local settings in environment files, never in commits. Configure database and OAuth settings through environment variables. Review upload handling when changing image routes, and do not commit generated dependencies or build output.
