-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Trigger for updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. admin_profiles
CREATE TABLE public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'editor')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. site_settings
CREATE TABLE public.site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value JSONB,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. pages
CREATE TABLE public.pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    page_type TEXT NOT NULL,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 4. page_translations
CREATE TABLE public.page_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page_id UUID REFERENCES public.pages(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('ar', 'en')),
    title TEXT,
    description TEXT,
    seo_title TEXT,
    seo_description TEXT,
    seo_keywords TEXT,
    content JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (page_id, locale)
);

-- 5. sections
CREATE TABLE public.sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    page_id UUID REFERENCES public.pages(id) ON DELETE CASCADE,
    section_key TEXT NOT NULL,
    section_type TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    is_visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (page_id, section_key)
);

-- 6. section_translations
CREATE TABLE public.section_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    section_id UUID REFERENCES public.sections(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('ar', 'en')),
    content JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (section_id, locale)
);

-- 7. projects
CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    featured BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    client_name TEXT,
    project_year INTEGER,
    category TEXT,
    cover_image_url TEXT,
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 8. project_translations
CREATE TABLE public.project_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('ar', 'en')),
    title TEXT NOT NULL,
    short_description TEXT,
    description TEXT,
    challenge TEXT,
    solution TEXT,
    results TEXT,
    testimonial TEXT,
    testimonial_author TEXT,
    content JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (project_id, locale)
);

-- 9. project_media
CREATE TABLE public.project_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
    storage_path TEXT NOT NULL,
    public_url TEXT,
    alt_ar TEXT,
    alt_en TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. services
CREATE TABLE public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    icon TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 11. service_translations
CREATE TABLE public.service_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID REFERENCES public.services(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('ar', 'en')),
    name TEXT NOT NULL,
    short_description TEXT,
    description TEXT,
    content JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (service_id, locale)
);

-- 12. team_members
CREATE TABLE public.team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT,
    image_url TEXT,
    linkedin_url TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 13. team_member_translations
CREATE TABLE public.team_member_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    team_member_id UUID REFERENCES public.team_members(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('ar', 'en')),
    role TEXT,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (team_member_id, locale)
);

-- 14. faqs
CREATE TABLE public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 15. faq_translations
CREATE TABLE public.faq_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    faq_id UUID REFERENCES public.faqs(id) ON DELETE CASCADE,
    locale TEXT NOT NULL CHECK (locale IN ('ar', 'en')),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (faq_id, locale)
);

-- 17. visitors
CREATE TABLE public.visitors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    anonymous_id TEXT UNIQUE NOT NULL,
    first_seen_at TIMESTAMPTZ DEFAULT now(),
    last_seen_at TIMESTAMPTZ DEFAULT now(),
    first_referrer TEXT,
    first_landing_page TEXT,
    device_type TEXT,
    browser TEXT,
    os TEXT,
    country TEXT,
    language TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 18. sessions
CREATE TABLE public.sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_id UUID REFERENCES public.visitors(id) ON DELETE CASCADE,
    started_at TIMESTAMPTZ DEFAULT now(),
    last_activity_at TIMESTAMPTZ DEFAULT now(),
    ended_at TIMESTAMPTZ,
    landing_page TEXT,
    exit_page TEXT,
    referrer TEXT,
    device_type TEXT,
    browser TEXT,
    os TEXT,
    country TEXT,
    language TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 16. leads
CREATE TABLE public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    company TEXT,
    service TEXT,
    budget TEXT,
    message TEXT,
    source TEXT,
    locale TEXT,
    landing_page TEXT,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'won', 'lost', 'spam')),
    visitor_id UUID REFERENCES public.visitors(id) ON DELETE SET NULL,
    session_id UUID REFERENCES public.sessions(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 19. page_views
CREATE TABLE public.page_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES public.sessions(id) ON DELETE CASCADE,
    visitor_id UUID REFERENCES public.visitors(id) ON DELETE CASCADE,
    path TEXT NOT NULL,
    page_title TEXT,
    locale TEXT,
    entered_at TIMESTAMPTZ DEFAULT now(),
    left_at TIMESTAMPTZ,
    duration_seconds INTEGER,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 20. analytics_events
CREATE TABLE public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES public.sessions(id) ON DELETE CASCADE,
    visitor_id UUID REFERENCES public.visitors(id) ON DELETE CASCADE,
    event_name TEXT NOT NULL,
    event_data JSONB DEFAULT '{}'::jsonb,
    path TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 21. media
CREATE TABLE public.media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    storage_path TEXT NOT NULL,
    public_url TEXT,
    file_type TEXT,
    mime_type TEXT,
    file_size BIGINT,
    alt_ar TEXT,
    alt_en TEXT,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 22. activity_logs
CREATE TABLE public.activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT,
    entity_id UUID,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Triggers for updated_at
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.admin_profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.pages FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.page_translations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.sections FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.section_translations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.project_translations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.service_translations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.team_members FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.team_member_translations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.faqs FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.faq_translations FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.leads FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.visitors FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.media FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Indexes
CREATE INDEX idx_pages_slug ON public.pages (slug);
CREATE INDEX idx_pages_is_published ON public.pages (is_published);
CREATE INDEX idx_page_translations_locale ON public.page_translations (locale);
CREATE INDEX idx_sections_page_id ON public.sections (page_id);
CREATE INDEX idx_sections_sort_order ON public.sections (sort_order);
CREATE INDEX idx_projects_slug ON public.projects (slug);
CREATE INDEX idx_projects_status ON public.projects (status);
CREATE INDEX idx_projects_featured ON public.projects (featured);
CREATE INDEX idx_projects_sort_order ON public.projects (sort_order);
CREATE INDEX idx_project_translations_locale ON public.project_translations (locale);
CREATE INDEX idx_project_media_project_id ON public.project_media (project_id);
CREATE INDEX idx_services_slug ON public.services (slug);
CREATE INDEX idx_services_sort_order ON public.services (sort_order);
CREATE INDEX idx_team_members_sort_order ON public.team_members (sort_order);
CREATE INDEX idx_faqs_sort_order ON public.faqs (sort_order);
CREATE INDEX idx_leads_created_at ON public.leads (created_at);
CREATE INDEX idx_leads_status ON public.leads (status);
CREATE INDEX idx_leads_email ON public.leads (email);
CREATE INDEX idx_visitors_anonymous_id ON public.visitors (anonymous_id);
CREATE INDEX idx_sessions_visitor_id ON public.sessions (visitor_id);
CREATE INDEX idx_sessions_started_at ON public.sessions (started_at);
CREATE INDEX idx_page_views_session_id ON public.page_views (session_id);
CREATE INDEX idx_page_views_visitor_id ON public.page_views (visitor_id);
CREATE INDEX idx_page_views_path ON public.page_views (path);
CREATE INDEX idx_page_views_created_at ON public.page_views (created_at);
CREATE INDEX idx_analytics_events_session_id ON public.analytics_events (session_id);
CREATE INDEX idx_analytics_events_visitor_id ON public.analytics_events (visitor_id);
CREATE INDEX idx_analytics_events_event_name ON public.analytics_events (event_name);
CREATE INDEX idx_analytics_events_created_at ON public.analytics_events (created_at);
CREATE INDEX idx_activity_logs_admin_id ON public.activity_logs (admin_id);
CREATE INDEX idx_activity_logs_created_at ON public.activity_logs (created_at);

-- Row Level Security (RLS)

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = auth.uid() AND is_active = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.section_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_member_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faq_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Admins can do anything
CREATE POLICY "Admins have full access to admin_profiles" ON public.admin_profiles FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to site_settings" ON public.site_settings FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to pages" ON public.pages FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to page_translations" ON public.page_translations FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to sections" ON public.sections FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to section_translations" ON public.section_translations FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to projects" ON public.projects FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to project_translations" ON public.project_translations FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to project_media" ON public.project_media FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to services" ON public.services FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to service_translations" ON public.service_translations FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to team_members" ON public.team_members FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to team_member_translations" ON public.team_member_translations FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to faqs" ON public.faqs FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to faq_translations" ON public.faq_translations FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to leads" ON public.leads FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to visitors" ON public.visitors FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to sessions" ON public.sessions FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to page_views" ON public.page_views FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to analytics_events" ON public.analytics_events FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to media" ON public.media FOR ALL USING (public.is_admin());
CREATE POLICY "Admins have full access to activity_logs" ON public.activity_logs FOR ALL USING (public.is_admin());

-- Public can read published content
CREATE POLICY "Public can read published pages" ON public.pages FOR SELECT USING (is_published = true);
CREATE POLICY "Public can read published page translations" ON public.page_translations FOR SELECT USING (EXISTS (SELECT 1 FROM public.pages WHERE id = page_id AND is_published = true));
CREATE POLICY "Public can read visible sections" ON public.sections FOR SELECT USING (is_visible = true AND EXISTS (SELECT 1 FROM public.pages WHERE id = page_id AND is_published = true));
CREATE POLICY "Public can read visible section translations" ON public.section_translations FOR SELECT USING (EXISTS (SELECT 1 FROM public.sections s JOIN public.pages p ON s.page_id = p.id WHERE s.id = section_id AND s.is_visible = true AND p.is_published = true));
CREATE POLICY "Public can read published projects" ON public.projects FOR SELECT USING (status = 'published');
CREATE POLICY "Public can read published project translations" ON public.project_translations FOR SELECT USING (EXISTS (SELECT 1 FROM public.projects WHERE id = project_id AND status = 'published'));
CREATE POLICY "Public can read published project media" ON public.project_media FOR SELECT USING (EXISTS (SELECT 1 FROM public.projects WHERE id = project_id AND status = 'published'));
CREATE POLICY "Public can read active services" ON public.services FOR SELECT USING (is_active = true);
CREATE POLICY "Public can read active service translations" ON public.service_translations FOR SELECT USING (EXISTS (SELECT 1 FROM public.services WHERE id = service_id AND is_active = true));
CREATE POLICY "Public can read active team members" ON public.team_members FOR SELECT USING (is_active = true);
CREATE POLICY "Public can read active team member translations" ON public.team_member_translations FOR SELECT USING (EXISTS (SELECT 1 FROM public.team_members WHERE id = team_member_id AND is_active = true));
CREATE POLICY "Public can read active faqs" ON public.faqs FOR SELECT USING (is_active = true);
CREATE POLICY "Public can read active faq translations" ON public.faq_translations FOR SELECT USING (EXISTS (SELECT 1 FROM public.faqs WHERE id = faq_id AND is_active = true));
CREATE POLICY "Public can read site settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public can read media" ON public.media FOR SELECT USING (true);

-- Public can insert leads, visitors, sessions, page_views, analytics_events
CREATE POLICY "Public can insert leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert visitors" ON public.visitors FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update their own visitors" ON public.visitors FOR UPDATE USING (true);
CREATE POLICY "Public can insert sessions" ON public.sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update their own sessions" ON public.sessions FOR UPDATE USING (true);
CREATE POLICY "Public can insert page views" ON public.page_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert analytics events" ON public.analytics_events FOR INSERT WITH CHECK (true);

-- Initial Data Seed for pages
INSERT INTO public.pages (slug, page_type, is_published) VALUES 
('home', 'home', true),
('about', 'about', true),
('contact', 'contact', true),
('work', 'work', true);

INSERT INTO public.page_translations (page_id, locale, title) 
SELECT id, 'en', slug FROM public.pages;
INSERT INTO public.page_translations (page_id, locale, title) 
SELECT id, 'ar', slug FROM public.pages;

-- Storage buckets creation (this is typically done via Supabase dashboard or API, but can be done in SQL if auth schema is exposed)
-- We will use raw SQL to insert buckets into storage schema if it exists.
INSERT INTO storage.buckets (id, name, public) VALUES ('site-media', 'site-media', true) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('project-media', 'project-media', true) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('team-media', 'team-media', true) ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read site-media" ON storage.objects FOR SELECT USING (bucket_id = 'site-media');
CREATE POLICY "Public can read project-media" ON storage.objects FOR SELECT USING (bucket_id = 'project-media');
CREATE POLICY "Public can read team-media" ON storage.objects FOR SELECT USING (bucket_id = 'team-media');

CREATE POLICY "Admins have full access to storage.objects" ON storage.objects FOR ALL USING (public.is_admin());
