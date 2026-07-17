
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS email text,
  ADD COLUMN IF NOT EXISTS technology text,
  ADD COLUMN IF NOT EXISTS polytechnic_type text,
  ADD COLUMN IF NOT EXISTS polytechnic_name text,
  ADD COLUMN IF NOT EXISTS roll_number text,
  ADD COLUMN IF NOT EXISTS current_semester text;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  INSERT INTO public.profiles (
    id, full_name, phone, email, technology, polytechnic_type, polytechnic_name, roll_number, current_semester
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    NEW.email,
    NEW.raw_user_meta_data->>'technology',
    NEW.raw_user_meta_data->>'polytechnic_type',
    NEW.raw_user_meta_data->>'polytechnic_name',
    NEW.raw_user_meta_data->>'roll_number',
    NEW.raw_user_meta_data->>'current_semester'
  )
  ON CONFLICT (id) DO NOTHING;

  IF NEW.email = 'miuacademy12@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'student') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$function$;
