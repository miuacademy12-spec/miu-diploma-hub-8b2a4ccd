-- Seeding BTEB subjects for major departments

DO $$ 
DECLARE 
    ct_id uuid;
    ee_id uuid;
    ce_id uuid;
    me_id uuid;
    el_id uuid;
BEGIN
    -- Get IDs
    SELECT id INTO ct_id FROM departments WHERE code = 'CT';
    SELECT id INTO ee_id FROM departments WHERE code = 'EE';
    SELECT id INTO ce_id FROM departments WHERE code = 'CE';
    SELECT id INTO me_id FROM departments WHERE code = 'ME';
    SELECT id INTO el_id FROM departments WHERE code = 'EL';

    -- 1st Semester (Common)
    INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
    (ct_id, 1, '25711', 'বাংলা-১', 'Bangla-I'),
    (ct_id, 1, '25712', 'ইংরেজি-১', 'English-I'),
    (ct_id, 1, '25911', 'গণিত-১', 'Mathematics-I'),
    (ct_id, 1, '25912', 'পদার্থবিজ্ঞান-১', 'Physics-I'),
    (ct_id, 1, '25913', 'রসায়ন', 'Chemistry'),
    (ct_id, 1, '26711', 'কম্পিউটার অ্যাপ্লিকেশন', 'Computer Application'),
    (ct_id, 1, '21011', 'প্রকৌশল অঙ্কন', 'Engineering Drawing');

    -- 2nd Semester (CT Example)
    IF ct_id IS NOT NULL THEN
        INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
        (ct_id, 2, '25721', 'বাংলা-২', 'Bangla-II'),
        (ct_id, 2, '25722', 'ইংরেজি-২', 'English-II'),
        (ct_id, 2, '25921', 'গণিত-২', 'Mathematics-II'),
        (ct_id, 2, '25922', 'পদার্থবিজ্ঞান-২', 'Physics-II'),
        (ct_id, 2, '26611', 'বেসিক ইলেকট্রনিক্স', 'Basic Electronics'),
        (ct_id, 2, '28511', 'কম্পিউটার পেরিফেরালস', 'Computer Peripherals');
    END IF;

    -- 3rd Semester (CT Example)
    IF ct_id IS NOT NULL THEN
        INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
        (ct_id, 3, '25931', 'গণিত-৩', 'Mathematics-III'),
        (ct_id, 3, '26631', 'আইটি সাপোর্ট সার্ভিসেস', 'IT Support Services'),
        (ct_id, 3, '28531', 'ডিজিটাল ইলেকট্রনিক্স-১', 'Digital Electronics-I'),
        (ct_id, 3, '28532', 'অ্যাপ্লিকেশন ডেভেলপমেন্ট ইউজিং পাইথন', 'Application Development using Python');
    END IF;

    -- 4th Semester (CT Example)
    IF ct_id IS NOT NULL THEN
        INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
        (ct_id, 4, '28541', 'কম্পিউটার আর্কিটেকচার অ্যান্ড অর্গানাইজেশন', 'Computer Architecture & Organization'),
        (ct_id, 4, '28542', 'ডেটা স্ট্রাকচার অ্যান্ড অ্যালগরিদম', 'Data Structure & Algorithm'),
        (ct_id, 4, '28543', 'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং', 'Object Oriented Programming');
    END IF;

    -- 5th Semester (CT Example)
    IF ct_id IS NOT NULL THEN
        INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
        (ct_id, 5, '28551', 'অপারেটিং সিস্টেমস', 'Operating Systems'),
        (ct_id, 5, '28552', 'ডাটাবেস ম্যানেজমেন্ট সিস্টেম', 'Database Management System'),
        (ct_id, 5, '28553', 'ওয়েব ডেভেলপমেন্ট', 'Web Development');
    END IF;

    -- 6th Semester (CT Example)
    IF ct_id IS NOT NULL THEN
        INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
        (ct_id, 6, '28561', 'নেটওয়ার্ক অ্যাডমিনিস্ট্রেশন অ্যান্ড সার্ভিসেস', 'Network Administration & Services'),
        (ct_id, 6, '28562', 'সফটওয়্যার ইঞ্জিনিয়ারিং', 'Software Engineering'),
        (ct_id, 6, '28563', 'মাইক্রোকন্ট্রোলার অ্যান্ড এমবেডেড সিস্টেম', 'Microcontroller & Embedded System');
    END IF;

    -- 7th Semester (CT Example)
    IF ct_id IS NOT NULL THEN
        INSERT INTO subjects (department_id, semester, subject_code, name_bn, name_en) VALUES
        (ct_id, 7, '28571', 'সাইবার সিকিউরিটি', 'Cyber Security'),
        (ct_id, 7, '28572', 'ক্লাউড কম্পিউটিং', 'Cloud Computing'),
        (ct_id, 7, '28573', 'মোবাইল অ্যাপ্লিকেশন ডেভেলপমেন্ট', 'Mobile Application Development');
    END IF;
END $$;
