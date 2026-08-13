-- Create AI config table for advanced admin settings
CREATE TABLE IF NOT EXISTS public.ai_config (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    active_provider text NOT NULL DEFAULT 'lovable', -- 'lovable' or 'gemini'
    gemini_api_key text,
    system_prompt text DEFAULT 'You are an advanced AI assistant for MIU Academy, an elite diploma engineering online portal. You have comprehensive knowledge of mathematics and engineering subjects. You learn from every interaction and provide precise, professional, and helpful responses in Bengali and English.',
    training_data text,
    is_live_preview_enabled boolean DEFAULT true,
    updated_at timestamptz DEFAULT now()
);

-- Seed initial config
INSERT INTO public.ai_config (active_provider)
VALUES ('lovable')
ON CONFLICT DO NOTHING;

-- Grants
GRANT SELECT, INSERT, UPDATE ON public.ai_config TO authenticated;
GRANT ALL ON public.ai_config TO service_role;

-- RLS
ALTER TABLE public.ai_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage ai_config"
ON public.ai_config
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Authenticated users can read active provider"
ON public.ai_config
FOR SELECT
TO authenticated
USING (true);
