# AI Research Agent

Autonomous Web Researcher + PDF + Email.

## Features
- **Autonomous Research**: Uses Gemini AI + Serper to research topics.
- **PDF Generation**: Creates professional PDF reports.
- **Email Delivery**: Sends reports to users.
- **Modern UI**: Next.js App Router + Tailwind.

## Setup

### Prerequisites
- Node.js 18+
- Redis (optional, runs inline if missing)
- MongoDB

### Installation
```bash
npm install
```

### Configuration
Copy `.env.example` to `apps/web/.env.local` and `apps/api/.env` and fill in secrets.

### Running Locally
```bash
# Start backend
cd apps/api
npm run dev

# Start frontend
cd apps/web
npm run dev
```

## Testing
1. Login to the dashboard.
2. Create a new research job.
3. Wait for progress to complete.
4. Download the PDF.
