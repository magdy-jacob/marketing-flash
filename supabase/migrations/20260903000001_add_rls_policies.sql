-- Enable RLS
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE section_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Create Public Read Policies
CREATE POLICY "Allow public read access to pages" ON pages FOR SELECT USING (true);
CREATE POLICY "Allow public read access to sections" ON sections FOR SELECT USING (true);
CREATE POLICY "Allow public read access to section_translations" ON section_translations FOR SELECT USING (true);
CREATE POLICY "Allow public read access to site_settings" ON site_settings FOR SELECT USING (true);
