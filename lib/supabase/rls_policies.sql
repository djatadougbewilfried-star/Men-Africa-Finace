-- Enable RLS for all tables
ALTER TABLE "Contact" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Quote" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Profile" ENABLE ROW LEVEL SECURITY;

-- Contact Policies
-- Allow anyone (anon) to insert contact requests
CREATE POLICY "Enable insert for everyone" ON "Contact"
  FOR INSERT WITH CHECK (true);

-- Allow only authenticated admins to view contacts (assuming role 'admin' or checked via email)
-- For now, allow authenticated users to view their own contacts (if we linked them) or just service role
-- Since we don't have roles implemented, we restrict read to service_role (implicit) or specific users
-- Here we just allow anon insert, and no public read.

-- Quote Policies
-- Allow anyone to insert quotes
CREATE POLICY "Enable insert for everyone" ON "Quote"
  FOR INSERT WITH CHECK (true);

-- Profile Policies
-- Users can read their own profile
CREATE POLICY "Users can read own profile" ON "Profile"
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON "Profile"
  FOR UPDATE USING (auth.uid() = id);

-- Public profiles? (If we had them)
-- CREATE POLICY "Public profiles are viewable by everyone" ON "Profiles"
--   FOR SELECT USING ( true );
