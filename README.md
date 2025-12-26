# AI Research Agent (Web ResearcherX)

A powerful autonomous web research agent that leverages Gemini AI and Serper to conduct in-depth research, generate professional PDF reports, and email them directly to users.

## 🚀 Features

- **Autonomous Research**: Intelligently searches the web using Serper and analyzes content with Gemini AI.
- **Deep Analysis**: Synthesizes information from multiple sources to provide comprehensive answers.
- **PDF Generation**: Creates professional-grade PDF reports with proper formatting and citations.
- **Email Delivery**: Automatically sends the generated research reports to the user's email.
- **Modern UI**: Built with Next.js 14 App Router, Tailwind CSS, and a clean, responsive design.
- **Task Queue**: Robust job processing with BullMQ and Redis to handle concurrent research tasks.

## 🛠️ Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express, BullMQ, Puppeteer, PDFKit
- **AI & Search**: Google Gemini AI, Serper dev
- **Database**: MongoDB (User data), Redis (Task Queue), Pinecone (Vector Search)
- **Infrastructure**: Docker (optional), Vercel (Frontend), Railway/Render (Backend)

## 📦 Setup & Installation

### Prerequisites

- Node.js 18+
- MongoDB
- Redis
- API Keys:
  - Google Gemini API key
  - Serper.dev API key
  - Firebase Admin SDK (for authentication)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd web-researcherx
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Configuration

1.  **Backend Environment:**
    Create `apps/api/.env` based on `apps/api/.env.example` (if available) or add:
    ```env
    PORT=5001
    MONGO_URI=mongodb://localhost:27017/research-agent
    REDIS_HOST=localhost
    REDIS_PORT=6379
    GEMINI_API_KEY=your_gemini_key
    SERPER_API_KEY=your_serper_key
    start_url=http://localhost:3000
    ```

2.  **Frontend Environment:**
    Create `apps/web/.env.local`:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:5001/api
    ```

### Running Locally

You can run the frontend and backend using the root scripts or individually.

**Option 1: Root Script (Recommended)**
```bash
npm run dev
```

**Option 2: Individual Services**

*Backend:*
```bash
cd apps/api
npm run dev
```

*Frontend:*
```bash
cd apps/web
npm run dev
```

## 🧪 Testing

1.  Open the dashboard at `http://localhost:3000`.
2.  Log in or continue as a guest (if enabled).
3.  Start a new research task by entering a topic (e.g., "Future of Quantum Computing").
4.  Monitor the progress in real-time.
5.  Once complete, download the PDF report or check your email.

## 📄 License

This project is licensed under the MIT License.
