# Plan - Fix Suggestion Page Error and Update Subjects

The user reported a "supervised environment not available" error on the suggestions page and mentioned that many subjects for Bangladesh Technical Education Board (BTEB) departments might be missing. I will fix the error and seed the database with more comprehensive subject data.

## User Review Required

> [!IMPORTANT]
> I will be adding a substantial number of subjects for various diploma departments (Computer, Electrical, Civil, etc.) to the database. If you have a specific list or CSV, please provide it. Otherwise, I will use standard BTEB curricula data.

## Proposed Changes

### Database & Backend
- Fix the "supervised environment not available" error by checking for incorrect use of server-side Node.js features in client-side code or misconfigured TanStack server functions.
- Seed the `subjects` table with a more complete list of subjects for common diploma departments and semesters (1st to 8th).
- Ensure RLS and GRANTs are correctly set for the `subjects` and `short_suggestions` tables.

### Frontend
- Update the Suggestions page to handle potential loading or missing data states more gracefully.
- Ensure the department and semester filtering works correctly with the expanded subject list.

## Technical Details

### Error Fix
The "supervised environment not available" error often occurs in TanStack Start when a server-side only module or Node.js built-in is accidentally imported or used in a way that leaks into the client bundle, or when the environment is not correctly initialized for a `createServerFn`. I will investigate the imports in `src/routes/suggestions.$semester.tsx` and `src/lib/suggestions.functions.ts`.

### Data Seeding
I will add subjects for:
- Computer Technology
- Electrical Technology
- Civil Technology
- Mechanical Technology
- Electronics Technology
- And others as available in standard BTEB 2022/2016 Probidhan.

### Migration
I will create a SQL migration to insert the missing subjects and ensure all necessary permissions are granted.
