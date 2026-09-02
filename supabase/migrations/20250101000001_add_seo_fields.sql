-- Add explicit OG and Canonical fields to page_translations

ALTER TABLE public.page_translations
ADD COLUMN canonical_url TEXT,
ADD COLUMN og_title TEXT,
ADD COLUMN og_description TEXT,
ADD COLUMN og_image TEXT;
