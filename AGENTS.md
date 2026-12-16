<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Git changes

Do not create commits or push changes without explicit user approval.

## E2E page and component objects

- Keep Playwright page objects in `e2e/pages/` and reusable component objects in `e2e/components/`. Compose component objects into page objects where those components appear.
- Keep E2E specs focused on user workflows. Use accessible locators and delegate reusable selector and interaction details to the relevant page or component object.
- Give page objects a shared base class only for behavior and required properties common to all pages, such as URL and heading locators, `goto()`, and `expectOpen()`.
- Name a component object after the application component it models.

## Custom hooks

- Keep callbacks stable when consumers rely on their identity, such as effect dependencies or props of memoised components. Use module-level functions for stateless callbacks and reuse React state setters directly.
- Prefer plain hook return objects. Use `useMemo` selectively for context values, derived values such as filters, or expensive calculations. If a dependency list becomes unwieldy, reconsider the memoisation. Always include the dependencies the callback or calculation reads.

## API route validation

- Use NextBox's built-in `validation` option on `createApiHandler` for route parameters, search parameters, headers and request bodies. Read parsed values from `validated` in the handler. Avoid duplicating validation already performed by a shared operation.
- Use `onValidationError` to preserve the route's error response. When different request parts need distinct messages, check each error's `source` and define which error takes precedence if multiple parts fail.

## Jest tests

- Group tests in every Jest test file under at least one `describe` block, even for a single test. The function or component name is sufficient as the description.
- Declare Jest module mocks in the same order as the corresponding imports in the module under test.

## TypeScript and JavaScript tests

- Name tests descriptively using the form `When ..., then ...`.
- Structure tests with Arrange, Act, and Assert sections. Combine sections when the test is short.
