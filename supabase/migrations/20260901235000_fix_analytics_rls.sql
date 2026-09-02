-- Drop the overly permissive UPDATE policies that used USING (true)
DROP POLICY IF EXISTS "Public can update their own visitors" ON public.visitors;
DROP POLICY IF EXISTS "Public can update their own sessions" ON public.sessions;

-- Note: No new public UPDATE policies are created. 
-- Public users can still INSERT via existing policies.
-- Future updates to visitors/sessions will be performed using server-side logic (e.g. service_role key)
-- Admin users retain their full access via the existing "Admins have full access to ..." policies.
