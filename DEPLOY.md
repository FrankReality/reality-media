# Deploying Reality Media to Vercel

This guide walks you through deploying your Next.js app to Vercel.

## Prerequisites
- GitHub account with repository
- Vercel account (sign up at vercel.com)
- Access to your database (we'll use Vercel Postgres or similar)

---

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **New Repository**
3. Name it `reality-media`
4. **Do NOT** initialize with README
5. Copy the repository URL (e.g., `https://github.com/YOUR_USERNAME/reality-media.git`)

---

## Step 2: Push Code to GitHub

Run these commands in your project folder:

```bash
# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Reality Media website"

# Add your GitHub repo (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/reality-media.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 3: Set Up Database

For Vercel, you need a cloud database. Options:

### Option A: Vercel Postgres (Recommended)
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **Storage** → **Create Database**
3. Select **Postgres** → **Create**
4. Copy the `DATABASE_URL` connection string

### Option B: Supabase (Free Alternative)
1. Go to [supabase.com](https://supabase.com) and create account
2. Create new project
3. Go to **Settings** → **Database** → **Connection String**
4. Select **URI** tab and copy the connection string
5. Add `?sslmode=require` at the end

---

## Step 4: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Select your `reality-media` repository
4. Click **Import**

### Configure Environment Variables

Click **Environment Variables** and add:

| Name | Value |
|------|-------|
| `DATABASE_URL` | Your database connection string |
| `JWT_SECRET` | A strong random secret (min 32 chars) |
| `NEXT_PUBLIC_SITE_URL` | `https://reality-media.vercel.app` (or your subdomain) |
| `NEXT_PUBLIC_SITE_NAME` | `Reality Media Digital Prints and Advertisement` |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | `Premium creative media agency...` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `+233591640900` |
| `NEXT_PUBLIC_FACEBOOK_URL` | `https://facebook.com/realitymedia` |
| `NEXT_PUBLIC_INSTAGRAM_URL` | `https://instagram.com/realitymedia` |

5. Click **Deploy**

---

## Step 5: Run Database Migrations

After first deploy, you need to set up the database tables:

### Option A: Via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Pull environment variables
vercel env pull .env.local

# Run migrations
npx prisma migrate deploy
```

### Option B: Via Prisma Studio (Local)
```bash
# Update .env.local with your Vercel database URL
# Then run migrations
npx prisma migrate deploy
```

---

## Step 6: Seed the Database (Optional)

Create admin account and sample data:

```bash
npx prisma db push
npx prisma db seed
```

---

## Step 7: Access Your Site

Your site will be live at:
- `https://reality-media.vercel.app` (or your chosen subdomain)
- Admin panel: `/admin/login`

---

## Troubleshooting

### Build Fails
- Check environment variables are set correctly
- Ensure `DATABASE_URL` has `?sslmode=require`

### Database Connection Error
- Verify DATABASE_URL is correct
- Check your database allows connections from Vercel IPs

### Images Not Loading
- Make sure images are in `public/` folder and use correct paths
- Check Cloudinary configuration if using cloud storage

---

## Custom Domain (Later)

Once you have a domain:
1. Go to Vercel Dashboard → Project → **Settings**
2. Click **Domains** → Add your domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_SITE_URL` to your domain