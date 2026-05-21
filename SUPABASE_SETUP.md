# Supabase Setup Guide for Campus Notice Board

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in:
   - **Project Name**: campus-notice-board
   - **Database Password**: (choose a strong password)
   - **Region**: (choose closest to you)
5. Click "Create new project" and wait for setup to complete

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, click on the **Settings** icon (gear icon) in the left sidebar
2. Click on **API** under Project Settings
3. You'll see:
   - **Project URL**: Copy this (e.g., `https://xxxxx.supabase.co`)
   - **anon public key**: Copy this (long string starting with `eyJ...`)

4. Update your `.env.local` file with these values:
```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## Step 3: Create Database Tables

1. In Supabase dashboard, click on **SQL Editor** in the left sidebar
2. Click **New Query**
3. Copy and paste the following SQL:

```sql
-- ============================================
-- CREATE PROFILES TABLE
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CREATE NOTICES TABLE
-- ============================================
CREATE TABLE notices (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('academic', 'event', 'urgent', 'general')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CREATE INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_notices_user_id ON notices(user_id);
CREATE INDEX idx_notices_created_at ON notices(created_at DESC);
CREATE INDEX idx_notices_category ON notices(category);
```

4. Click **Run** to execute the SQL

## Step 4: Enable Row Level Security (RLS)

1. Still in SQL Editor, create a **New Query**
2. Copy and paste the following SQL:

```sql
-- ============================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES TABLE POLICIES
-- ============================================

-- Policy 1: Users can read their own profile
CREATE POLICY "Users can read own profile"
ON profiles
FOR SELECT
USING (auth.uid() = id);

-- Policy 2: Users can insert their own profile
CREATE POLICY "Users can insert own profile"
ON profiles
FOR INSERT
WITH CHECK (auth.uid() = id);

-- Policy 3: Users can update their own profile
CREATE POLICY "Users can update own profile"
ON profiles
FOR UPDATE
USING (auth.uid() = id);

-- ============================================
-- NOTICES TABLE POLICIES
-- ============================================

-- Policy 1: Everyone can read all notices (public feed)
CREATE POLICY "Everyone can read notices"
ON notices
FOR SELECT
USING (true);

-- Policy 2: Signed-in users can insert notices
CREATE POLICY "Signed-in users can insert notices"
ON notices
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Policy 3: Users can delete only their own notices
CREATE POLICY "Users can delete own notices"
ON notices
FOR DELETE
USING (auth.uid() = user_id);
```

3. Click **Run** to execute the SQL

## Step 5: Create Database Trigger (Auto-create Profile)

1. Create another **New Query** in SQL Editor
2. Copy and paste the following SQL:

```sql
-- ============================================
-- FUNCTION: Auto-create profile on user signup
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- TRIGGER: Execute function after user signup
-- ============================================
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

3. Click **Run** to execute the SQL

## Step 6: Enable Realtime

1. Create another **New Query** in SQL Editor
2. Copy and paste the following SQL:

```sql
-- ============================================
-- ENABLE REALTIME FOR NOTICES TABLE
-- ============================================
ALTER PUBLICATION supabase_realtime ADD TABLE notices;
```

3. Click **Run** to execute the SQL

**Alternative Method (UI):**
1. Go to **Database** → **Replication** in the left sidebar
2. Find the `notices` table
3. Toggle the switch to enable replication

## Step 7: Configure Authentication Settings

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Make sure **Email** is enabled
3. Go to **Authentication** → **Settings**
4. Under **Email Auth**, set:
   - **Enable Email Signup**: ON
   - **Enable Email Confirmations**: OFF (for testing; turn ON for production)
5. Under **Site URL**, add:
   - `http://localhost:5173` (for local development)
6. Under **Redirect URLs**, add:
   - `http://localhost:5173/**`

## Step 8: Test Your Setup

1. Make sure your `.env.local` file has the correct values
2. Restart your development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser
4. Try to:
   - Sign up with a new account
   - Sign in
   - Post a notice
   - Delete your own notice
   - Open another browser tab and see real-time updates

## Verification Checklist

- [ ] Tables created: `profiles` and `notices`
- [ ] RLS enabled on both tables
- [ ] All 6 RLS policies created
- [ ] Trigger function created and attached
- [ ] Realtime enabled for `notices` table
- [ ] Email auth enabled
- [ ] `.env.local` file updated with correct keys
- [ ] Application runs without errors
- [ ] Can sign up and sign in
- [ ] Can post notices when signed in
- [ ] Can delete own notices only
- [ ] Real-time updates work across tabs

## Troubleshooting

### Issue: "relation 'profiles' does not exist"
- Make sure you ran the table creation SQL
- Check the SQL Editor for any error messages

### Issue: "new row violates row-level security policy"
- Make sure RLS policies are created correctly
- Check that the trigger function is working (try signing up a new user)

### Issue: "Invalid API key"
- Double-check your `.env.local` file
- Make sure you copied the **anon public** key, not the service role key
- Restart your dev server after changing `.env.local`

### Issue: Real-time not working
- Make sure you ran the realtime SQL command
- Check that the `notices` table is enabled in Database → Replication
- Check browser console for WebSocket connection errors

### Issue: Can't delete notices
- Make sure the DELETE policy is created
- Check that `session.user.id` matches `notice.user_id`
- Check browser console for errors

## Next Steps

Once everything is working locally, proceed to `DEPLOYMENT.md` for instructions on deploying to Vercel.
