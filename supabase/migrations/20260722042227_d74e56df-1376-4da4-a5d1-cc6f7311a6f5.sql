ALTER TABLE public.materials
  ADD COLUMN IF NOT EXISTS department_id uuid REFERENCES public.departments(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS subject_id uuid REFERENCES public.subjects(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS semester_num int CHECK (semester_num BETWEEN 1 AND 8),
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;

CREATE INDEX IF NOT EXISTS idx_materials_filter ON public.materials (semester_num, department_id, subject_id);
CREATE INDEX IF NOT EXISTS idx_materials_drive_file ON public.materials (drive_file_id);

UPDATE public.materials
SET semester_num = CASE
  WHEN semester ~ '^[0-9]+$' THEN semester::int
  WHEN semester LIKE '১%' THEN 1
  WHEN semester LIKE '২%' THEN 2
  WHEN semester LIKE '৩%' THEN 3
  WHEN semester LIKE '৪%' THEN 4
  WHEN semester LIKE '৫%' THEN 5
  WHEN semester LIKE '৬%' THEN 6
  WHEN semester LIKE '৭%' THEN 7
  WHEN semester LIKE '৮%' THEN 8
  ELSE semester_num
END
WHERE semester_num IS NULL AND semester IS NOT NULL;