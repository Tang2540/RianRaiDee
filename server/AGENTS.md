# Server Guidelines

## Scope and Structure

This guide applies to `server/`. The API uses Express, Mongoose, and Passport. Define HTTP endpoints in `routes/`, data schemas in `models/`, and shared database, authentication, and upload setup in `config/`. `index.js` wires middleware and mounts the route modules. Uploaded files are served from `public/images/`.

## Development and Configuration

Install dependencies with `npm install` and start the API with `node index.js` from this directory. The API defaults to port `3000`; the client runs at `http://localhost:5173`. Configure database and OAuth credentials through local environment settings. Do not commit secrets or replace deployment-specific values with hard-coded credentials.

## Implementation Conventions

Use the existing CommonJS `require`/`module.exports` style and match nearby JavaScript formatting. Keep route handlers focused on request/response behavior, and put reusable schema definitions in `models/`. Preserve middleware and authentication behavior when adding routes; check CORS, sessions, and upload handling for changes that affect browser requests or files.

## Testing

There is no server unit-test framework configured; the `npm test` script is a placeholder and currently fails intentionally. Validate API changes through the relevant client Cypress workflow when possible, with the API and database running. Update or add browser specs under `../client/cypress/e2e/` for affected user-visible behavior.
