-- Grant SELECT access to anon and authenticated roles for the live_classes table
GRANT SELECT ON public.live_classes TO anon, authenticated;
GRANT ALL ON public.live_classes TO service_role;
