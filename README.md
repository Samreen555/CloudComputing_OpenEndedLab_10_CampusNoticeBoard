# 📢 Campus Notice Board

A full-stack web application for managing campus notices with real-time updates, built with React, Vite, and Supabase.

## 🌟 Features

### ✅ Public Notice Feed (R1)
- Anyone can view all notices without signing in
- Displays title, body, category, author email, and timestamp
- Sorted by most recent first

### 🔍 Category Filter (R2)
- Filter by: Academic, Event, Urgent, General
- Real-time filtering without page reload
- "All Categories" option to view everything

### 🔐 Authentication (R3)
- Email and password registration
- Email and password login
- Sign out functionality
- Clear UI indication of signed-in vs guest mode

### ✍️ Post Notices (R4)
- Only signed-in users can post
- Form fields: title, body, category
- Notices automatically linked to author

### 🗑️ Delete Own Notices (R5)
- Authors can delete their own notices
- Database-level RLS prevents unauthorized deletion
- Immediate deletion without page reload

### ⚡ Real-Time Updates (R6)
- New notices appear instantly across all open tabs
- Deletions sync in real-time
- Powered by Supabase Realtime

### 🚀 Deployed Live (R7)
- Deployed on Vercel
- Environment variables configured
- Public URL available

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Backend/Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **Deployment**: Vercel
- **Version Control**: GitHub

## 📁 Project Structure

```
campus-notice-board/
├── src/
│   ├── components/
│   │   ├── Auth.jsx              # Authentication component
│   │   ├── NoticeBoard.jsx       # Main feed with real-time updates
│   │   ├── NoticeForm.jsx        # Post creation form
│   │   └── NoticeCard.jsx        # Individual notice display
│   ├── supabaseClient.js         # Supabase configuration
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Styling
│   └── main.jsx                  # Entry point
├── public/                       # Static assets
├── .env.local                    # Environment variables (not in git)
├── .env.example                  # Environment variables template
├── SUPABASE_SETUP.md            # Supabase setup instructions
├── DEPLOYMENT.md                 # Vercel deployment guide
├── package.json                  # Dependencies
└── vite.config.js               # Vite configuration
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Vercel account (for deployment)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/campus-notice-board.git
cd campus-notice-board
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   copy .env.example .env.local
   ```

2. Get your Supabase credentials:
   - Go to your Supabase project dashboard
   - Navigate to Settings → API
   - Copy the **Project URL** and **anon public** key

3. Update `.env.local`:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 4. Set Up Supabase Database

Follow the detailed instructions in **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**

Quick summary:
1. Create `profiles` and `notices` tables
2. Enable Row Level Security (RLS)
3. Create RLS policies
4. Set up database trigger for auto-profile creation
5. Enable Realtime on `notices` table
6. Configure authentication settings

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 6. Deploy to Vercel

Follow the detailed instructions in **[DEPLOYMENT.md](./DEPLOYMENT.md)**

## 📊 Database Schema

### `profiles` Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key, references auth.users |
| email | TEXT | User's email address |
| display_name | TEXT | Optional display name |
| created_at | TIMESTAMPTZ | Account creation timestamp |

### `notices` Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGSERIAL | Primary key, auto-increment |
| user_id | UUID | Foreign key to profiles.id |
| title | TEXT | Notice title |
| body | TEXT | Notice content |
| category | TEXT | One of: academic, event, urgent, general |
| created_at | TIMESTAMPTZ | Notice creation timestamp |

## 🔒 Security Features

### Row Level Security (RLS) Policies

**Profiles Table:**
- Users can read their own profile
- Users can insert their own profile
- Users can update their own profile

**Notices Table:**
- Everyone can read all notices (public feed)
- Only signed-in users can insert notices
- Users can only delete their own notices

### Database Trigger
- Automatically creates a profile when a new user signs up
- Ensures data consistency

## 🎨 Design System

### Color Palette
- **Primary Dark**: `#0f2b3d` (Navy Blue)
- **Primary Light**: `#1a4a6f` (Ocean Blue)
- **Accent**: `#3b82f6` (Bright Blue)
- **Background**: `#f5f7fa` (Light Gray)
- **Card Background**: `#ffffff` (White)
- **Text Primary**: `#1a2a3a`
- **Text Secondary**: `#334155`
- **Borders**: `#eef2f6`

### Category Colors
- **Academic**: Blue (`#e8f0fe` / `#1e40af`)
- **Event**: Pink (`#fdf2f8` / `#9d174d`)
- **Urgent**: Red (`#fef2f2` / `#b91c1c`)
- **General**: Green (`#ecfdf5` / `#065f46`)

### Features
- Responsive design (mobile-friendly)
- Hover effects on cards
- Rounded corners (12-16px)
- Subtle shadows
- Loading states

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🧪 Testing the Application

### Local Testing
1. Sign up with a test account
2. Sign in
3. Post a notice
4. Open another browser tab/window
5. Verify real-time updates
6. Test category filtering
7. Delete your own notice
8. Sign out and verify guest mode

### Production Testing
1. Visit your Vercel URL
2. Repeat all local tests
3. Test on mobile devices
4. Check browser console for errors

## 🐛 Troubleshooting

### Common Issues

**"Invalid API key"**
- Check `.env.local` has correct Supabase credentials
- Restart dev server after changing `.env.local`

**"relation 'profiles' does not exist"**
- Run the SQL commands in SUPABASE_SETUP.md
- Check SQL Editor for errors

**Real-time not working**
- Enable Realtime in Supabase: Database → Replication
- Check browser console for WebSocket errors

**Can't delete notices**
- Verify RLS policies are created
- Check that you're signed in as the notice author

## 📚 Documentation

- [Supabase Setup Guide](./SUPABASE_SETUP.md) - Complete database setup
- [Deployment Guide](./DEPLOYMENT.md) - Deploy to Vercel
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Supabase Documentation](https://supabase.com/docs)

## 🤝 Contributing

This is a student project for CC Lab. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is created for educational purposes as part of BSE-6A CC Lab coursework.

## 👥 Author

**BSE-6A Student**
- Course: Cloud Computing Lab
- Project: Campus Notice Board

## 🙏 Acknowledgments

- Supabase for the amazing backend platform
- Vercel for seamless deployment
- React and Vite teams for excellent developer experience

---

