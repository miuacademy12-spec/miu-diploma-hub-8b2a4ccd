# Plan: Suggestion Page Fix and UI Improvement

The user is experiencing an "environment unavailable" error on the suggestion page and wants UI improvements for adding new suggestions, specifically adding a subject code search and result filtering.

## Analysis
1.  **"Environment Unavailable" Error**: This typically occurs in TanStack Start when Node.js `process.env` is accessed during hydration or in the browser bundle. Although previous attempts tried to fix this by using `process.env['KEY']`, the error might persist if some modules containing these calls are being imported into the client bundle.
2.  **UI Improvements**: The "New Suggestion" form in `src/routes/admin.suggestions.tsx` needs a better search interface for subjects, emphasizing subject code searching.
3.  **Missing Subjects**: The user mentioned missing subjects. I will check the `subjects` table and provide a migration if needed, though they already have a significant number (187+).

## Proposed Changes

### 1. Fix "Environment Unavailable" Error
-   Review and isolate server-only modules.
-   Ensure `src/lib/drive.functions.ts` and `src/lib/suggestions.functions.ts` do not leak `process.env` to the client.
-   Wrap `process.env` access in `import.meta.env.SSR` guards or move them entirely into server-only handlers.

### 2. Improve Suggestion Form UI
-   **Subject Search**: Enhance the subject selection in `SuggestionForm` within `src/routes/admin.suggestions.tsx`.
-   Add a clear "Subject Code" input and search results list.
-   Improve the layout with better spacing and professional styling using OKLCH tokens.

### 3. Database & Data
-   Verify subject coverage for major departments (Computer, Electrical, Civil, etc.).
-   Run a query to ensure BTEB subjects are adequately represented.

## Technical Details
-   **File Isolation**: Use `.server.ts` naming for files that should NEVER be imported by the client.
-   **Environment Variables**: Ensure `process.env` is only accessed inside `.handler()` of `createServerFn`.
-   **UI Refinement**: Use Tailwind CSS v4 and the project's custom design system (indigo/violet tokens).

## Verification Plan
1.  **Build Check**: Run `bun run build` to ensure no SSR/hydration errors occur.
2.  **Runtime Check**: Navigate to the suggestions page in the preview and verify the error is gone.
3.  **UI Check**: Open the "New Suggestion" modal and test the subject code search.
