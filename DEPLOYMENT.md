# Deployment Guide

### Step 1: Supabase Setup

1. **Create Supabase Setup**
   - Go to https://supabase.com
   - Click "New Project"
   - Choose organization and fill in project details
   - Wait for project to initialize

2. **Run SQL Setup**
   - Go to SQL Editor in Supabase Dashboard
   - Copy contents of `supabase-setup.sql`
   - Run the SQL script
   - Verify table creation

3. **Enable Realtime**
   - Go to Database → Replication
   - Find `bookmarks` table
   - Toggle "Enable" for Realtime

4. **Get API Credentials**
   - Go to Settings → API
   - Copy `Project URL` and `anon public` key
   - Save these for later

### Step 2: Google OAuth Setup (10 minutes)

1. **Create Google Cloud Project**
   - Go to https://console.cloud.google.com
   - Create new project or select existing
   - Enable Google+ API

2. **Create OAuth Credentials**
   - Navigate to "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: "Web application"
   - Name: "Smart Bookmark App"

3. **Add Redirect URIs**
   
   https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback
   http://localhost:3000/auth/callback
   
   Replace `YOUR-PROJECT-REF` with your Supabase project reference

4. **Copy Credentials**
   - Copy Client ID and Client Secret

5. **Configure Supabase Auth**
   - In Supabase: Authentication → Providers
   - Enable Google
   - Paste Client ID and Client Secret
   - Save

### Step 3: Local Testing

1. **Create Environment File**
   
   cp .env.local.example .env.local
   

2. **Add Your Credentials**
   Edit `.env.local`:
   
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   

3. **Install & Run**
   
   npm install
   npm run dev
   

4. **Test Locally**
   - Open http://localhost:3000
   - Sign in with Google
   - Add a bookmark
   - Open in another tab - should sync in real-time!

### Step 4: Deploy to Vercel

1. **Push to GitHub**
   
   git init
   git add .
   git commit -m "Initial commit: Smart Bookmark App"
   git branch -M main
   git remote add origin YOUR-GITHUB-REPO-URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Framework Preset: Next.js (auto-detected)

3. **Add Environment Variables**
   In Vercel deployment settings:
   
   NEXT_PUBLIC_SUPABASE_URL = https://YOUR-PROJECT-REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your-anon-key-here
   

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Copy your deployment URL

5. **Update OAuth Redirect**
   - Go back to Google Cloud Console
   - Add new redirect URI:
   
   https://your-app-name.vercel.app/auth/callback
   

### Step 5: Final Testing

1. Visit your Vercel URL
2. Sign in with Google
3. Add bookmarks
4. Test real-time sync in multiple tabs
5. Test delete functionality

## Common Issues & Solutions

### Issue: "Invalid redirect URI"
**Solution**: Make sure you've added the exact redirect URI to Google Console:
- Format: `https://your-project.supabase.co/auth/v1/callback`
- No trailing slash
- Match exactly

### Issue: Real-time not working
**Solution**: 
1. Check Realtime is enabled in Supabase (Database → Replication)
2. Verify RLS policies are set correctly
3. Check browser console for connection errors

### Issue: Environment variables not working in Vercel
**Solution**:
1. Ensure variables start with `NEXT_PUBLIC_`
2. Redeploy after adding variables
3. Check they're in the correct environment (Production)

### Issue: Database connection errors
**Solution**:
1. Verify Supabase URL and anon key are correct
2. Check RLS policies allow read/write access
3. Ensure user is authenticated before querying
