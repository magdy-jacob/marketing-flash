-- Add metadata and internal_notes to leads table
ALTER TABLE public.leads 
ADD COLUMN metadata JSONB DEFAULT '{}'::jsonb,
ADD COLUMN internal_notes TEXT;
