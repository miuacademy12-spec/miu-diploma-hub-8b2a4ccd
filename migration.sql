-- Grant necessary permissions to teachers and live_classes
GRANT ALL ON public.teachers TO authenticated;
GRANT ALL ON public.teachers TO service_role;
GRANT SELECT ON public.teachers TO anon;

GRANT ALL ON public.live_classes TO authenticated;
GRANT ALL ON public.live_classes TO service_role;
GRANT SELECT ON public.live_classes TO anon;

-- Seed Teachers
INSERT INTO public.teachers (name, designation, photo_url, subject, is_active)
VALUES 
('ড. মো: আব্দুর রহিম', 'সিনিয়র লেকচারার (মেকানিক্যাল)', 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200&h=200', 'Mechanical Engineering', true),
('প্রকৌশলী আনিসুর রহমান', 'বিভাগীয় প্রধান (সিভিল)', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200', 'Civil Engineering', true),
('মোসা: শারমিন আক্তার', 'ইন্সট্রাক্টর (কম্পিউটার)', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200', 'Computer Technology', true),
('মো: তৌহিদুল ইসলাম', 'লেকচারার (ইলেকট্রিক্যাল)', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200', 'Electrical Technology', true),
('প্রকৌশলী কামরুল হাসান', 'কো-অর্ডিনেটর', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200', 'Electronics Technology', true),
('মো: আরিফ হোসেন', 'সিনিয়র শিক্ষক (গণিত)', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200', 'General Science', true),
('তানিয়া সুলতানা', 'লেকচারার (ইংরেজি)', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200', 'Humanities', true);

-- Seed Live Classes
INSERT INTO public.live_classes (title, subject, description, thumbnail_url, video_url, is_free, is_published, video_source)
VALUES 
('Diploma Physics-1: Chapter 1 Full Review', 'Physics-1', 'Learn the basics of measurements and units in this comprehensive session.', 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800&h=450', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 'youtube'),
('Computer Programming in C: Functions & Pointers', 'Programming in C', 'Master advanced C concepts for your upcoming mid-term exam.', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800&h=450', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 'youtube'),
('Basic Electricity: Circuits & Ohm's Law', 'Basic Electricity', 'Interactive session solving circuit problems.', 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800&h=450', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 'youtube');
