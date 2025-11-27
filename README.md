# Admin Panel for SAMPHONE

A modern admin panel for managing repair shop operations, team members, and device tickets.

## Features

- 🔐 **Authentication**: Admin and Team Member login
- 👥 **Team Management**: Add, edit, and manage team members
- 📱 **Device Management**: Create and track repair tickets
- 📊 **Dashboard**: View statistics and recent activities
- 🗑️ **Trash Management**: Restore or permanently delete items

## Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Component library
- **LocalStorage** - Data persistence

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Default Login Credentials

**Admin:**
- Email: `sam@samphone.com`
- Password: `admin123`

**Team Members:**
- Created by admin with generated username and password

## Deployment

### Deploy to Vercel

1. Push your code to GitHub repository: `https://github.com/Sheetallinks/admin-panel-samphone.git`

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "Add New Project"

4. Import your GitHub repository

5. Vercel will auto-detect Next.js settings

6. Click "Deploy"

Your app will be live at `https://your-project.vercel.app`

## Project Structure

```
├── app/
│   ├── dashboard/      # Dashboard page
│   ├── login/          # Login page
│   ├── team/           # Team management
│   ├── tickets/        # Device tickets
│   └── trash/          # Deleted items
├── components/         # React components
├── lib/                # Utilities
└── public/             # Static assets
```

## License

Private project for SAMPHONE

