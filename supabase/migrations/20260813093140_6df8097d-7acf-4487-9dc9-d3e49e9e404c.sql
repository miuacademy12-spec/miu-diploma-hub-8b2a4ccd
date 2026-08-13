-- Add photo_url to profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS photo_url text;

-- Seed demo live classes if the table is empty
-- Using column names we know or suspect based on typical patterns (no sort_order)
INSERT INTO public.live_classes (title, subject, description, thumbnail_url, video_url, is_free, is_published)
SELECT 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ১ম পর্ব — গণিত-১', 'Mathematics-1', 'আমাদের নিয়মিত লাইভ ক্লাসে গণিত-১ এর গুরুত্বপূর্ণ বিষয়গুলো নিয়ে আলোচনা করা হবে।', 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800&h=450', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true
WHERE NOT EXISTS (SELECT 1 FROM public.live_classes LIMIT 1);

INSERT INTO public.live_classes (title, subject, description, thumbnail_url, video_url, is_free, is_published)
SELECT 'সিভিল ইঞ্জিনিয়ারিং ড্রয়িং — টিপস এন্ড ট্রিকস', 'Civil Drawing', 'ড্রয়িং এর বেসিক থেকে প্রো লেভেলের টিপস পাবেন এই ক্লাসে।', 'https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=800&h=450', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true
WHERE NOT EXISTS (SELECT 1 FROM public.live_classes WHERE title = 'সিভিল ইঞ্জিনিয়ারিং ড্রয়িং — টিপস এন্ড ট্রিকস');

INSERT INTO public.live_classes (title, subject, description, thumbnail_url, video_url, is_free, is_published)
SELECT 'কম্পিউটার ফান্ডামেন্টাল — কুইক রিভিশন', 'Computer Fundamentals', 'পরীক্ষার আগে গুরুত্বপূর্ণ টপিকগুলো এক নজরে দেখে নিন।', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800&h=450', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true
WHERE NOT EXISTS (SELECT 1 FROM public.live_classes WHERE title = 'কম্পিউটার ফান্ডামেন্টাল — কুইক রিভিশন');