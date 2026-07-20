
-- 1. departments
CREATE TABLE public.departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name_bn text NOT NULL,
  name_en text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.departments TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.departments TO authenticated;
GRANT ALL ON public.departments TO service_role;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "departments read all" ON public.departments FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "departments admin write" ON public.departments FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_departments_updated BEFORE UPDATE ON public.departments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 2. subjects
CREATE TABLE public.subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id uuid NOT NULL REFERENCES public.departments(id) ON DELETE CASCADE,
  semester int NOT NULL CHECK (semester BETWEEN 1 AND 8),
  subject_code text NOT NULL,
  name_bn text NOT NULL,
  name_en text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (department_id, subject_code)
);
CREATE INDEX idx_subjects_dept_sem ON public.subjects (department_id, semester);
GRANT SELECT ON public.subjects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.subjects TO authenticated;
GRANT ALL ON public.subjects TO service_role;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "subjects read all" ON public.subjects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "subjects admin write" ON public.subjects FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_subjects_updated BEFORE UPDATE ON public.subjects FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 3. extend short_suggestions
ALTER TABLE public.short_suggestions
  ADD COLUMN IF NOT EXISTS department_id uuid REFERENCES public.departments(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS subject_id uuid REFERENCES public.subjects(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS semester_num int CHECK (semester_num BETWEEN 1 AND 8),
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;
CREATE INDEX IF NOT EXISTS idx_short_suggestions_filter ON public.short_suggestions (semester_num, department_id, subject_id);

-- 4. extend profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS department_id uuid REFERENCES public.departments(id) ON DELETE SET NULL;

-- 5. seed departments
INSERT INTO public.departments (code, name_bn, name_en, sort_order) VALUES
  ('CT',   'কম্পিউটার টেকনোলজি',        'Computer Technology',          10),
  ('EE',   'ইলেকট্রিক্যাল টেকনোলজি',    'Electrical Technology',        20),
  ('EL',   'ইলেকট্রনিক্স টেকনোলজি',     'Electronics Technology',       30),
  ('CE',   'সিভিল টেকনোলজি',            'Civil Technology',             40),
  ('ME',   'মেকানিক্যাল টেকনোলজি',      'Mechanical Technology',        50),
  ('RAC',  'রেফ্রিজারেশন ও এয়ার কন্ডিশনিং','Refrigeration & AC',       60),
  ('AUT',  'অটোমোবাইল টেকনোলজি',       'Automobile Technology',        70),
  ('ARCH', 'আর্কিটেকচার টেকনোলজি',      'Architecture Technology',      80),
  ('POW',  'পাওয়ার টেকনোলজি',           'Power Technology',             90),
  ('CH',   'কেমিক্যাল টেকনোলজি',        'Chemical Technology',         100),
  ('TEX',  'টেক্সটাইল টেকনোলজি',        'Textile Technology',          110),
  ('FT',   'ফুড টেকনোলজি',              'Food Technology',             120)
ON CONFLICT (code) DO NOTHING;

-- 6. seed Electrical Technology subjects (representative BTEB syllabus)
DO $$
DECLARE ee_id uuid;
BEGIN
  SELECT id INTO ee_id FROM public.departments WHERE code = 'EE';
  IF ee_id IS NULL THEN RETURN; END IF;

  INSERT INTO public.subjects (department_id, semester, subject_code, name_bn, name_en, sort_order) VALUES
  -- Semester 1
  (ee_id, 1, '65711', 'বাংলা-১',                     'Bangla-1',                    10),
  (ee_id, 1, '65712', 'ইংরেজি-১',                     'English-1',                   20),
  (ee_id, 1, '65911', 'গণিত-১',                       'Mathematics-1',               30),
  (ee_id, 1, '65912', 'পদার্থবিজ্ঞান-১',              'Physics-1',                   40),
  (ee_id, 1, '66711', 'বেসিক ইলেকট্রিসিটি',          'Basic Electricity',           50),
  (ee_id, 1, '67011', 'ইঞ্জিনিয়ারিং ড্রয়িং',        'Engineering Drawing',         60),
  -- Semester 2
  (ee_id, 2, '65721', 'বাংলা-২',                     'Bangla-2',                    10),
  (ee_id, 2, '65722', 'ইংরেজি-২',                     'English-2',                   20),
  (ee_id, 2, '65921', 'গণিত-২',                       'Mathematics-2',               30),
  (ee_id, 2, '65922', 'পদার্থবিজ্ঞান-২',              'Physics-2',                   40),
  (ee_id, 2, '66721', 'ইলেকট্রিক্যাল সার্কিট-১',    'Electrical Circuits-1',       50),
  (ee_id, 2, '66722', 'ইলেকট্রিক্যাল ইনস্টলেশন প্ল্যানিং','Electrical Installation Planning',60),
  -- Semester 3
  (ee_id, 3, '65931', 'গণিত-৩',                       'Mathematics-3',               10),
  (ee_id, 3, '65932', 'রসায়ন',                         'Chemistry',                   20),
  (ee_id, 3, '66731', 'ইলেকট্রিক্যাল সার্কিট-২',    'Electrical Circuits-2',       30),
  (ee_id, 3, '66732', 'ইলেকট্রিক্যাল ইনস্টলেশন প্ল্যানিং-২','Electrical Installation Planning-2',40),
  (ee_id, 3, '66811', 'বেসিক ইলেকট্রনিক্স',           'Basic Electronics',           50),
  -- Semester 4
  (ee_id, 4, '65941', 'গণিত-৪',                       'Mathematics-4',               10),
  (ee_id, 4, '66741', 'ডিসি মেশিন',                   'DC Machines',                 20),
  (ee_id, 4, '66742', 'ইলেকট্রিক্যাল ও ইলেকট্রনিক ম্যাটেরিয়ালস','Electrical & Electronic Materials',30),
  (ee_id, 4, '66743', 'ইলেকট্রিক্যাল ইঞ্জিনিয়ারিং ম্যাটেরিয়ালস','Electrical Engineering Materials',40),
  (ee_id, 4, '66821', 'ইন্ডাস্ট্রিয়াল ইলেকট্রনিক্স',  'Industrial Electronics',      50),
  -- Semester 5
  (ee_id, 5, '66751', 'এসি মেশিন-১',                 'AC Machines-1',               10),
  (ee_id, 5, '66752', 'ইলেকট্রিক্যাল পাওয়ার জেনারেশন','Electrical Power Generation',  20),
  (ee_id, 5, '66753', 'ইলেকট্রিক্যাল সার্কিট-৩',    'Electrical Circuits-3',       30),
  (ee_id, 5, '66831', 'ডিজিটাল ইলেকট্রনিক্স-১',      'Digital Electronics-1',       40),
  (ee_id, 5, '68351', 'বিজনেস অর্গানাইজেশন',         'Business Organization',       50),
  -- Semester 6
  (ee_id, 6, '66761', 'এসি মেশিন-২',                 'AC Machines-2',               10),
  (ee_id, 6, '66762', 'ইলেকট্রিক্যাল পাওয়ার ট্রান্সমিশন','Electrical Power Transmission',20),
  (ee_id, 6, '66763', 'ইলেকট্রিক্যাল ইনস্ট্রুমেন্টস ও মেজারমেন্টস','Electrical Instruments & Measurements',30),
  (ee_id, 6, '66764', 'পাওয়ার প্ল্যান্ট ইঞ্জিনিয়ারিং','Power Plant Engineering',    40),
  (ee_id, 6, '66841', 'PLC ও অটোমেশন',               'PLC & Automation',            50),
  -- Semester 7
  (ee_id, 7, '66771', 'ইলেকট্রিক্যাল পাওয়ার ডিস্ট্রিবিউশন','Electrical Power Distribution',10),
  (ee_id, 7, '66772', 'সুইচগিয়ার ও প্রোটেকশন',      'Switchgear & Protection',     20),
  (ee_id, 7, '66773', 'ইলেকট্রিক্যাল ওয়ার্কশপ প্র্যাকটিস','Electrical Workshop Practice',30),
  (ee_id, 7, '66851', 'মাইক্রোপ্রসেসর ও ইন্টারফেসিং','Microprocessor & Interfacing',40),
  (ee_id, 7, '68371', 'এন্টারপ্রিনিউরশিপ',           'Entrepreneurship',            50),
  -- Semester 8
  (ee_id, 8, '66781', 'পাওয়ার সিস্টেম প্রোটেকশন',   'Power System Protection',     10),
  (ee_id, 8, '66782', 'ইলেকট্রিক্যাল কন্ট্রোল সিস্টেম','Electrical Control Systems',20),
  (ee_id, 8, '66783', 'রিনিউয়েবল এনার্জি টেকনোলজি', 'Renewable Energy Technology', 30),
  (ee_id, 8, '66784', 'প্রজেক্ট ওয়ার্ক',             'Project Work',                40),
  (ee_id, 8, '66785', 'ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট', 'Industrial Management',       50)
  ON CONFLICT (department_id, subject_code) DO NOTHING;
END $$;
