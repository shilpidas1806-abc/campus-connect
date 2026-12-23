# CampusConnect AI

**One Campus. One Platform. Smarter Learning.**

CampusConnect AI is a role-based intelligent college management and student support platform built with React, Vite, Tailwind CSS, Recharts, and Firebase/Gemini integration.

## Features
- **Role-Based Portals**: Dedicated dashboards for **Student**, **Faculty**, and **Administrator**.
- **AI Academic Assistant**: Conversational assistant with suggested prompts, attendance/assignment lookups, note summaries, and practice question generation (runs in **Demo Mode** when no backend Gemini proxy is configured).
- **Smart Attendance**: Subject-wise tracking, percentage calculations, and 75% threshold alerts.
- **Assignment Management**: Publish, submit, and review assignments with feedback.
- **Study Materials, Timetable & Exams**: Searchable notes with AI summaries, weekly timetable, and exam schedules.
- **Analytics, Forum & Notifications**: Recharts visualizations, department forums, and notification center.

## Quick Start (Local)
```bash
cd campusconnect-ai
npm install
npm run dev
```

## Firebase & Gemini Setup
1. Copy `.env.example` to `.env` and fill in your Firebase project credentials.
2. Deploy `firestore.rules` to your Firebase project for role-based access control.
3. Point `VITE_AI_PROXY_ENDPOINT` to a secure backend function that calls the Gemini API (never expose your `GEMINI_API_KEY` in frontend code).
