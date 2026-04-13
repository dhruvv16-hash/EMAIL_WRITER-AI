# EMAIL_WRITER-AI

An AI-powered email reply assistant that combines:

- A Spring Boot backend for prompt generation and Gemini API integration
- A React web app to generate and copy smart replies
- A Chrome extension that injects an AI Reply button inside Gmail compose

This repository demonstrates end-to-end full-stack integration between browser extension UI, web UI, and backend AI services.

## Features

- Generate context-aware email replies from raw email content
- Select reply tone (professional, friendly, casual)
- One-click copy from the React UI
- Gmail compose integration via Chrome extension content script
- REST API backend that can be reused by both web and extension clients

## Architecture

1. React app or Chrome extension sends a POST request to backend.
2. Spring Boot API builds a structured prompt.
3. Backend calls Gemini generateContent endpoint.
4. Extracted text response is returned to client.
5. Client displays or inserts the generated reply.

## Repository Structure

- email-writer-sb/: Spring Boot backend API
- email-writer-react/: React + Vite frontend
- email-writer-ext/: Chrome extension for Gmail
- preview/: README screenshots
- email-writer-video.mp4: demo recording

## API Details

Backend base URL:

- http://localhost:8080

Generate reply endpoint:

- POST /api/email/generate

Example request body:

```json
{
  "emailContent": "Thank you for your message...",
  "tone": "professional"
}
```

Example response:

```text
Dear Team,
Thank you for your email...
```

## Prerequisites

- Java 21
- Maven (or use the included Maven Wrapper)
- Node.js 18+ and npm
- Google Gemini API key
- Google Chrome (for extension testing)

## Setup and Execution

### 1. Clone Repository

```bash
git clone https://github.com/dhruvv16-hash/EMAIL_WRITER-AI.git
cd EMAIL_WRITER-AI
```

### 2. Configure Gemini API Key (Backend)

Set your Gemini API key as an environment variable (recommended, no secrets in git):

Windows PowerShell:

```powershell
$env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

macOS/Linux:

```bash
export GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

The backend reads this value using `GEMINI_API_KEY` from `application.yaml`.

### 3. Run Spring Boot Backend

From repository root:

```bash
cd email-writer-sb
./mvnw spring-boot:run
```

Windows PowerShell:

```powershell
cd email-writer-sb
.\mvnw.cmd spring-boot:run
```

Backend runs on:

- http://localhost:8080

### 4. Run React Frontend

Open a second terminal from repository root:

```bash
cd email-writer-react
npm install
npm run dev
```

Frontend runs on:

- http://localhost:5173

### 5. Load Chrome Extension (Gmail Integration)

1. Open Chrome and go to chrome://extensions/
2. Enable Developer mode
3. Click Load unpacked
4. Select folder: email-writer-ext
5. Open Gmail and compose/reply to an email
6. Click AI Reply button to generate response via backend API

## Screenshots

### Gmail Compose with AI Reply Button Injected

![Gmail Compose with AI Reply Button](preview/email-generator-ui.png)

### Generated AI Reply Inserted into Compose Box

![Generated AI Reply in Gmail](preview/gmail-ai-reply-button.png)

## Demo Video

- [Watch Screen Recording](email-writer-video.mp4)

## Troubleshooting

- 404 or connection refused: ensure backend is running on port 8080.
- Failed to generate reply: verify Gemini API key and billing/quota.
- Extension button not appearing: refresh Gmail tab after loading extension.
- CORS issues: keep backend running with current CrossOrigin settings.

## Author

Dhruv Vira

## License

This project is for educational and portfolio purposes.
