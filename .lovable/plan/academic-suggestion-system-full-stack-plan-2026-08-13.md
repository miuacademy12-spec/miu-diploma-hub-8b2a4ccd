# Academic Suggestion System — Full-Stack Plan

## 1. Homepage "একাডেমিক সাজেশন সমূহ" section redesign
- `BooksSection` in `src/routes/index.tsx`: remove inner padding around the card image so image fills the card edge-to-edge (rounded top corners only), text/CTA sit below with padding.
- Keep 4 semester-style cards, hover lift, but image is now full-bleed (no white gap on any side).
- Each card links to `/suggestions/<semester>` (new route, requires login → department → subject list).

## 2. Database (Supabase migration)

New tables + extend existing:

**`departments`** — BTEB technologies
- `id`, `code` (e.g. `RAC`, `CT`, `EE`), `name_bn`, `name_en`, `created_at`

**`subjects`** — BTEB syllabus master list
- `id`, `department_id → departments`, `semester` (1-8), `subject_code` (e.g. `66811`), `name_bn`, `name_en`, `created_at`
- Unique on `(department_id, subject_code)`

**Extend `short_suggestions`** (existing table used for suggestions):
- Add `semester int` (1-8), `department_id uuid → departments`, `subject_id uuid → subjects`, `cover_image_url text` (branded cover), `pdf_drive_id text`, `pdf_name text`, `is_published bool default true`
- Index on `(semester, department_id, subject_id)`

**Extend `profiles`**:
- Add `department_id uuid → departments` (nullable) — set on first download or from registration

**RLS + GRANTs**:
- `departments`, `subjects`: public SELECT to `anon` + `authenticated` (read-only reference data); admin write via `has_role`.
- `short_suggestions`: public SELECT of published rows (metadata + cover only); download endpoint gated to authenticated.
- All GRANTs included in migration per project rule.

**Seed**: initial departments + electrical department subjects (semesters 1-8) as starting data; other departments can be seeded incrementally.

## 3. Admin Panel — new "সাজেশন" section

New route `src/routes/admin.suggestions.tsx` (added to sidebar between Books and Materials):

- **List view**: filter by semester + department + subject; shows cover thumb, subject name/code, semester, department.
- **Create/Edit modal**:
  - Semester dropdown (১ম–৮ম পর্ব)
  - Department dropdown (loaded from `departments`)
  - Subject picker: searchable combobox filtered by chosen department+semester, searchable by subject name OR code
  - Cover image upload (stored as optimized WebP base64 in `cover_image_url`, same pattern as hero banners — small file, no Drive)
  - PDF upload → goes to Google Drive via existing `/api/public/admin/upload-drive` (add new `suggestions` category folder)
  - Publish toggle
- **Bulk mode**: pick a semester + department, then upload multiple subject PDFs in one flow (one row per subject).

Also add admin sub-page for managing **Departments** and **Subjects** master data (CRUD + CSV-style bulk add for BTEB syllabus).

## 4. Public suggestion pages

- `src/routes/suggestions.$semester.tsx` — landing for a semester
  - Public: shows semester intro + department chooser
  - If user not logged in and clicks "ডাউনলোড" → redirect to `/auth?redirect=/suggestions/<semester>`
  - After login, if `profiles.department_id` is null → prompt to select department (saves to profile)
  - Then shows filtered subject grid (only subjects for that department + semester) with cover image + download button.

- Download button hits an authenticated server fn (`getSuggestionDownloadUrl`) that:
  - Verifies session
  - Returns signed Drive download URL (reuses existing `/api/public/download` signing logic)
  - Increments a download counter (optional column)

## 5. Frontend implementation notes

- Semester cards on homepage use existing gradient styling; only image padding changes.
- Suggestion pages reuse `src/routes/semester.$semester.tsx` visual language for consistency.
- Department select uses shadcn `Combobox`/`Command` for searchable UX.
- All fetching via TanStack Query + server fns for authed reads; public reads via publishable-key server fn.

## 6. Order of implementation

1. Migration: departments, subjects, extend short_suggestions & profiles, RLS, GRANTs, seed departments + electrical subjects
2. Server fns: `listDepartments`, `listSubjects(deptId, semester)`, `listPublishedSuggestions(semester, deptId)`, `upsertSuggestion` (admin), `getSuggestionDownloadUrl` (auth)
3. Admin routes: `admin.suggestions.tsx` + `admin.suggestions.subjects.tsx` (master data)
4. Public route: `suggestions.$semester.tsx` with department gate
5. Homepage `BooksSection` redesign (full-bleed image) + link wiring
6. Drive folder category `suggestions` added to upload endpoint

---

**তোমার confirmation দাও, তারপর migration থেকে শুরু করে পুরোটা এক এক করে ship করব।**
