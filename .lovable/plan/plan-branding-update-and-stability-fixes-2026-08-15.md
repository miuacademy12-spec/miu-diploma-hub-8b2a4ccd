# Plan: Branding Update and Stability Fixes

This plan addresses branding consistency (MIU), navigation fixes for the registration flow, and performance optimizations for site-wide settings loading.

## 1. Branding Consistency (MIU)
- **Rename Branding**: Replace all occurrences of "MIU Bangladesh" or "MIU Academy" in titles/metadata with "MIU" to maintain a clean brand identity as requested.
- **Update Metadata**: Synchronize SEO metadata in the root route and individual page routes.
- **Update Defaults**: Fix the `DEFAULT_SITE_SETTINGS` in the settings hook.

## 2. Registration Flow Fixes
- **Fix Redirects**: Update all "Registration" buttons that currently lead to the Login page to correctly navigate to the Registration mode (`/auth?mode=signup`).
- **Default CTA Link**: Update the default CTA URL in site settings to include the signup mode.
- **Contextual Registration**: Ensure that registration prompts (e.g., when downloading a PDF) explicitly trigger the signup view.

## 3. Performance & Stability
- **Cache Optimization**: Refine the `useSiteSettings` hook to prevent redundant Supabase fetches on every page mount when valid cached data exists.
- **Mobile Viewport**: Ensure consistent branding and layout scaling on mobile devices.

## Technical Details

### Branding & SEO
- Update `src/hooks/use-site-settings.ts`:
  - `brand_name: "MIU"`
  - `site_name: "MIU"`
  - `cta_url: "/auth?mode=signup"`
  - Update `seo` default map to use "MIU" consistently.
- Update `src/routes/__root.tsx`:
  - Update `head.meta.title` and `head.meta.description`.
- Update `src/routes/semester.$semester.tsx`:
  - Update `head.meta.title`.
- Update `src/routes/suggestions.$semester.tsx`:
  - Update `head.meta.title`.

### Navigation
- Update `src/routes/index.tsx`:
  - Find all `Link` or `a` tags pointing to `/auth` and ensure they include `search={{ mode: "signup" }}` when the label is "রেজিস্ট্রেশন করুন".
- Update `src/routes/suggestions.$semester.tsx`:
  - Fix the `navigate` call in the registration prompt to include `mode: "signup"`.
- Update `src/routes/auth.tsx`:
  - Ensure the `AuthPage` component correctly initializes its internal state from the search param even on subsequent route changes.

### Performance
- Refactor `src/hooks/use-site-settings.ts`:
  - Add a timestamp to the cache and only fetch if older than 5 minutes or if the app was just reloaded.
  - Use a global promise variable to prevent concurrent duplicate fetches.
