# Smart Bookmark App

Smart Bookmark App is a simple real-time bookmark manager built using Next.js and Supabase.
It allows users to sign in with Google, save their favorite links, and access them securely
from anywhere with instant real-time updates.

Live Demo: https://smart-bookmark-app-brown.vercel.app

## Features

- Google login using OAuth (no email/password needed)
- Add bookmarks with title and URL
- Each user can see only their own bookmarks
- Real-time sync across multiple tabs
- Delete bookmarks anytime
- Responsive UI (desktop + mobile)
- Automatic dark/light mode support

## Tech Stack

- **Next.js** (App Router)
- **Supabase** (Auth, Database, Realtime)
- **Tailwind CSS**
- **TypeScript**
- **Vercel** (deployment)

## Requirements

Before running the project, make sure you have:

- Node.js
- A Supabase account
- A Google Cloud project for OAuth

## Getting Started

### 1. Clone the Repository


git clone <your-repo-url>
cd smart-bookmark-app
npm install
2. Supabase Setup
Create Project
Go to https://supabase.com

Create a new project

Wait until the database is ready

Run SQL Setup
Open Supabase Dashboard → SQL Editor
Run the SQL present in supabase-setup.sql.

This will:

Create the bookmarks table

Enable Row Level Security

Add policies so users can only access their own data

Enable Realtime
Go to Database → Replication

Enable replication for the bookmarks table

3. Google OAuth Configuration
Google Cloud Console
Open Google Cloud Console

Create or select a project

Enable Google OAuth

Create OAuth Client ID (Web Application)

Add redirect URLs:

https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback
http://localhost:3000/auth/callback
Supabase Auth
Go to Authentication → Providers

Enable Google

Paste Client ID and Client Secret

Save changes

4. Environment Variables
Create a .env.local file in the root directory:

NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
Values are available in:
Supabase Dashboard → Settings → API

5. Run Locally
npm run dev
Open:
http://localhost:3000

6. Deploy to Vercel
Push project to GitHub

Import repository into Vercel

Add environment variables in Vercel settings

Deploy the project

After deployment, add this redirect URL in Google Console:

https://your-app.vercel.app/auth/callback


How the App Works
Authentication
User signs in using Google

Supabase handles OAuth

Session is stored securely

Real-time Sync
Supabase Realtime listens for database changes

Any insert/delete/update reflects instantly

No page refresh required

Security
Row Level Security ensures data privacy

All bookmarks are linked to authenticated users

Users cannot access other users’ data

<!-- Challenges Faced -->
Realtime not updating initially
Fixed by enabling replication and correct channel filters

<!-- OAuth redirect errors -->
Resolved by matching redirect URLs exactly

<!-- Environment variables missing in production -->
Fixed by adding variables in Vercel and redeploying

<!-- Testing Checklist -->
Google login works
Can add bookmarks
Data is user-specific
Real-time sync works across tabs
Delete works correctly
Works on mobile and desktop