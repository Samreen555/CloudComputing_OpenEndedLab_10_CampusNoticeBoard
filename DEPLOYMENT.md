# Deployment Guide - Vercel

This guide will help you deploy your Campus Notice Board application to Vercel.

## Prerequisites

- [ ] Supabase project fully set up (see `SUPABASE_SETUP.md`)
- [ ] Application working locally
- [ ] GitHub account
- [ ] Vercel account (free tier is fine)

## Step 1: Push Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Campus Notice Board"
   ```

2. **Create a new repository on GitHub**:
   - Go to [https://github.com/new](https://github.com/new)
   - Repository name: `campus-notice-board`
   - Visibility: **Public** (as per requirements)
   - Do NOT initialize with README (we already have code)
   - Click "Create repository"

3. **Push your code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/campus-notice-board.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**:
   - Visit [https://vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Find and select your `campus-notice-board` repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Vite (should auto-detect)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (should auto-fill)
   - **Output Directory**: `dist` (should auto-fill)

4. **Add Environment Variables**:
   Click "Environment Variables" and add:
   
   | Name | Value |
   |------|-------|
   | `VITE_SUPABASE_URL` | Your Supabase project URL |
   | `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

   **Important**: Copy these from your `.env.local` file or Supabase dashboard

5. **Deploy**:
   - Click "Deploy"
   - Wait 1-2 minutes for the build to complete
   - You'll get a URL like: `https://campus-notice-board-xxxxx.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? (select your account)
   - Link to existing project? **N**
   - What's your project's name? `campus-notice-board`
   - In which directory is your code located? `./`
   - Want to override settings? **N**

4. **Add Environment Variables**:
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```
   
   Paste the values when prompted, and select "Production" environment.

5. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Step 3: Configure Supabase for Production

1. **Go to Supabase Dashboard**:
   - Navigate to **Authentication** → **URL Configuration**

2. **Add Vercel URL to Site URL**:
   - **Site URL**: `https://your-app-name.vercel.app`
   - Replace with your actual Vercel URL

3. **Add Vercel URL to Redirect URLs**:
   - Click "Add URL" under **Redirect URLs**
   - Add: `https://your-app-name.vercel.app/**`
   - This allows authentication redirects to work

4. **Save Changes**

## Step 4: Test Your Deployment

1. **Open your Vercel URL** in a browser

2. **Test all features**:
   - [ ] Page loads without errors
   - [ ] Can see existing notices (if any)
   - [ ] Can sign up with a new account
   - [ ] Can sign in
   - [ ] Can post a notice when signed in
   - [ ] Can delete own notices
   - [ ] Real-time updates work (open two tabs)
   - [ ] Category filter works
   - [ ] Sign out works

3. **Check browser console** for any errors

## Step 5: Enable Automatic Deployments

Vercel automatically deploys when you push to GitHub:

1. **Make a change** to your code
2. **Commit and push**:
   ```bash
   git add .
   git commit -m "Update feature"
   git push
   ```
3. **Vercel will automatically deploy** the new version
4. Check the Vercel dashboard to see deployment status

## Common Deployment Issues

### Issue: "Failed to load environment variables"
**Solution**: 
- Go to Vercel dashboard → Your Project → Settings → Environment Variables
- Make sure both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
- Redeploy the project

### Issue: "Authentication not working on production"
**Solution**:
- Check Supabase Auth settings
- Make sure your Vercel URL is added to Site URL and Redirect URLs
- Clear browser cache and try again

### Issue: "Build failed"
**Solution**:
- Check the build logs in Vercel dashboard
- Make sure all dependencies are in `package.json`
- Try building locally first: `npm run build`

### Issue: "Real-time not working on production"
**Solution**:
- Check that realtime is enabled in Supabase
- Check browser console for WebSocket errors
- Make sure your Supabase project is not paused (free tier pauses after inactivity)

### Issue: "CORS errors"
**Solution**:
- This shouldn't happen with Supabase, but if it does:
- Check that you're using the correct Supabase URL
- Make sure you're using the anon key, not the service role key

## Vercel Dashboard Features

### Deployments
- View all deployments (production and preview)
- Roll back to previous versions
- View build logs

### Analytics (Optional)
- Enable Web Analytics to see visitor stats
- Free tier includes basic analytics

### Domains (Optional)
- Add a custom domain
- Vercel provides free SSL certificates

### Environment Variables
- Manage all environment variables
- Different values for Production, Preview, and Development

## Project URLs

After deployment, you'll have:

1. **Production URL**: `https://your-app-name.vercel.app`
   - This is your main public URL
   - Share this for evaluation

2. **Git Branch URLs**: 
   - Each branch gets its own preview URL
   - Useful for testing before merging to main

## Updating Your Deployment

To update your live site:

```bash
# Make changes to your code
git add .
git commit -m "Description of changes"
git push
```

Vercel will automatically:
1. Detect the push
2. Build your project
3. Deploy to production
4. Your site updates in ~1-2 minutes

## Cost

- **Vercel Free Tier**: 
  - Unlimited deployments
  - 100 GB bandwidth/month
  - Automatic HTTPS
  - Perfect for this project

- **Supabase Free Tier**:
  - 500 MB database
  - 1 GB file storage
  - 2 GB bandwidth
  - Pauses after 1 week of inactivity (just visit to wake up)

## Final Checklist

- [ ] Code pushed to public GitHub repository
- [ ] Deployed to Vercel successfully
- [ ] Environment variables configured
- [ ] Supabase URLs updated for production
- [ ] All features tested on production URL
- [ ] No console errors on production
- [ ] Public URL ready to share

## Your Deployment URLs

Fill these in after deployment:

- **GitHub Repository**: `https://github.com/YOUR_USERNAME/campus-notice-board`
- **Live Application**: `https://your-app-name.vercel.app`
- **Vercel Dashboard**: `https://vercel.com/YOUR_USERNAME/campus-notice-board`

---

## Need Help?

- **Vercel Docs**: [https://vercel.com/docs](https://vercel.com/docs)
- **Supabase Docs**: [https://supabase.com/docs](https://supabase.com/docs)
- **Vercel Support**: [https://vercel.com/support](https://vercel.com/support)

Congratulations! Your Campus Notice Board is now live! 🎉
