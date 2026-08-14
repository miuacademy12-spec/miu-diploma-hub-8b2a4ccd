-- Electrical Technology (93801185-6e7b-4bb6-8398-0f5cc0180477) - Rest of semesters
-- Computer Technology (c0ed82da-46c5-44a0-a45b-ec602e839767) - Rest of semesters
-- We already have some 1st semester. Let's add more for major departments to be safe.

DO $$
DECLARE
    ct_id uuid := 'c0ed82da-46c5-44a0-a45b-ec602e839767';
    ee_id uuid := '93801185-6e7b-4bb6-8398-0f5cc0180477';
    ce_id uuid := '8addf757-281b-4fe3-8ee1-6ad502f972ad';
BEGIN
    -- Computer 2nd Sem
    INSERT INTO public.subjects (department_id, semester, subject_code, name_bn, name_en, sort_order)
    VALUES 
    (ct_id, 2, '66621', 'ডাটাবেস অ্যাপ্লিকেশনস', 'Database Applications', 10),
    (ct_id, 2, '66622', 'আইটি সাপোর্ট সার্ভিসেস', 'IT Support Services', 20),
    (ct_id, 2, '65921', 'গণিত-২', 'Mathematics-2', 30),
    (ct_id, 2, '65922', 'পদার্থবিজ্ঞান-২', 'Physics-2', 40),
    (ct_id, 2, '65722', 'ইংরেজি-২', 'English-2', 50),
    (ct_id, 2, '65811', 'সোশ্যাল সায়েন্স', 'Social Science', 60)
    ON CONFLICT (department_id, subject_code) DO NOTHING;

    -- Computer 3rd Sem
    INSERT INTO public.subjects (department_id, semester, subject_code, name_bn, name_en, sort_order)
    VALUES 
    (ct_id, 3, '66631', 'প্রোগ্রামিং এসেনশিয়ালস', 'Programming Essentials', 10),
    (ct_id, 3, '66632', 'ডিজিটাল ইলেকট্রনিক্স', 'Digital Electronics', 20),
    (ct_id, 3, '66633', 'অ্যাপ্লিকেশন ডেভেলপমেন্ট ইউজিং পাইথন', 'Application Development using Python', 30),
    (ct_id, 3, '65931', 'গণিত-৩', 'Mathematics-3', 40),
    (ct_id, 3, '66731', 'ইলেকট্রিক্যাল সার্কিটস ও মেশিনস', 'Electrical Circuits & Machines', 50)
    ON CONFLICT (department_id, subject_code) DO NOTHING;

    -- Computer 4th Sem
    INSERT INTO public.subjects (department_id, semester, subject_code, name_bn, name_en, sort_order)
    VALUES 
    (ct_id, 4, '66641', 'ডাটা স্ট্রাকচার ও অ্যালগরিদম', 'Data Structure & Algorithm', 10),
    (ct_id, 4, '66642', 'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং', 'Object Oriented Programming', 20),
    (ct_id, 4, '66643', 'কম্পিউটার পেরিফেরালস', 'Computer Peripherals', 40),
    (ct_id, 4, '66644', 'ডেটা কমিউনিকেশন', 'Data Communication', 50),
    (ct_id, 4, '65841', 'বিজনেস অর্গানাইজেশন ও কমিউনিকেশন', 'Business Organization & Communication', 60)
    ON CONFLICT (department_id, subject_code) DO NOTHING;

    -- Electrical 2nd Sem
    INSERT INTO public.subjects (department_id, semester, subject_code, name_bn, name_en, sort_order)
    VALUES 
    (ee_id, 2, '66721', 'ইলেকট্রিক্যাল সার্কিট-১', 'Electrical Circuits-1', 10),
    (ee_id, 2, '66722', 'ইলেকট্রিক্যাল অ্যাপ্লায়েন্স', 'Electrical Appliances', 20),
    (ee_id, 2, '65921', 'গণিত-২', 'Mathematics-2', 30),
    (ee_id, 2, '65922', 'পদার্থবিজ্ঞান-২', 'Physics-2', 40),
    (ee_id, 2, '65722', 'ইংরেজি-২', 'English-2', 50)
    ON CONFLICT (department_id, subject_code) DO NOTHING;

    -- Civil 2nd Sem
    INSERT INTO public.subjects (department_id, semester, subject_code, name_bn, name_en, sort_order)
    VALUES 
    (ce_id, 2, '66421', 'সিভিল ইঞ্জিনিয়ারিং মেটেরিয়ালস', 'Civil Engineering Materials', 10),
    (ce_id, 2, '66422', 'সার্ভেইং-১', 'Surveying-1', 20),
    (ce_id, 2, '65921', 'গণিত-২', 'Mathematics-2', 30),
    (ce_id, 2, '65922', 'পদার্থবিজ্ঞান-২', 'Physics-2', 40),
    (ce_id, 2, '65722', 'ইংরেজি-২', 'English-2', 50)
    ON CONFLICT (department_id, subject_code) DO NOTHING;
END $$;
