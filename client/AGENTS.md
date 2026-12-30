# Client Guidelines

## Scope and Structure

This guide applies to `client/`. The app is React with TypeScript and Vite. Put route-level views in `src/pages/`, reusable interface elements in `src/components/`, shared auth and search state in `src/utils/`, and browser workflows in `cypress/e2e/`. Keep public static files in `public/`.

## Development and Checks

Run `npm run dev` for local development, `npm run build` to type-check and create the production bundle, and `npm run lint` to run ESLint. Start the API and its database dependencies when exercising flows that make backend requests. Run Cypress interactively with `npx cypress open` or headlessly with `npx cypress run`; its configured frontend base URL is `http://localhost:5173`.

## Implementation Conventions

Use TypeScript for app code. Name components and page files in PascalCase (for example, `Profile.tsx`), and name hooks with the `use` prefix. Follow nearby formatting and keep shared behavior in the existing context and utility modules rather than duplicating it across pages. Add or update Cypress specs in `cypress/e2e/` with descriptive names such as `review.spec.cy.js`.

## Change Validation

For UI changes, run `npm run lint` and `npm run build`; run the relevant Cypress workflow for changes to user interactions. Include screenshots in pull requests when they help explain visual changes.
