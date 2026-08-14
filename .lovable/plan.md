# Plan - Live Class Data Synchronization

The user reported that the "Free Classes" section on the homepage is showing placeholder/incorrect data instead of the actual data from the `live_classes` database table. My investigation confirmed that although the frontend code attempts to fetch data from Supabase, it falls back to static demo data because the `live_classes` table is missing appropriate `SELECT` permissions for the `anon` (public) role.

## Proposed Changes

### Database Security
- Update the `live_classes` table permissions to grant `SELECT` access to `anon` and `authenticated` roles. This is required for the Supabase Data API to return results to non-logged-in visitors.

### Frontend Synchronization
- Review and refine the `FreeClassSection` in `src/routes/index.tsx` to ensure it correctly handles the data returned from the database, specifically matching the columns `title`, `subject`, `thumbnail_url`, and `video_url`.
- Ensure the "fallback" behavior is only used if the database is truly empty, not if the request fails due to permissions.

## Technical Details
- SQL Migration: `GRANT SELECT ON public.live_classes TO anon, authenticated;`
- File to edit: `src/routes/index.tsx`

## Verification Plan
- Run the Playwright script again to verify that the titles on the homepage now match the titles found in the database (e.g., "ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ১ম পর্ব — গণিত-১").
- Check for successful 200 responses in the network logs for the Supabase API calls.
