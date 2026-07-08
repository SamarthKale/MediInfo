# MediNotify 💊

A simple medicine reminder web application with Telegram notifications.

## Features

- ✅ Add, edit, and delete medicines
- ✅ Telegram bot integration for reminders
- ✅ Automatic reminder scheduling (node-cron)
- ✅ Mark medicines as Taken / Skip / Remind Later
- ✅ Reminder history tracking
- ✅ Clean, responsive healthcare UI

## Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React, Vite, Tailwind CSS     |
| Backend   | Node.js, Express              |
| Storage   | Local JSON files              |
| Bot       | Telegraf (Telegram Bot API)   |
| Scheduler | node-cron                     |

## Project Structure

```
MediInfo/
├── client/          # React frontend
├── server/          # Express backend
├── data/            # JSON data files
│   ├── medicines.json
│   ├── history.json
│   ├── telegram.json
│   └── settings.json
├── .env.example
└── README.md
```

## Setup

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your Telegram bot token:

```
TELEGRAM_BOT_TOKEN=your_token_from_botfather
PORT=5000
```

### 3. Run the App

```bash
npm run dev
```

This starts both the backend (port 5000) and frontend (port 5173).

## Telegram Bot Setup

1. Open Telegram and search for **@BotFather**
2. Send `/newbot` and follow the prompts
3. Copy the token to your `.env` file
4. Start the server, then open your bot and send `/connect`

## API Endpoints

| Method | Endpoint               | Description          |
|--------|------------------------|----------------------|
| GET    | /api/medicines         | List all medicines   |
| POST   | /api/medicines         | Add a medicine       |
| PUT    | /api/medicines/:id     | Update a medicine    |
| DELETE | /api/medicines/:id     | Delete a medicine    |
| GET    | /api/history           | Get reminder history |
| GET    | /api/telegram          | Telegram status      |
| POST   | /api/telegram/connect  | Manual connect       |

## License

MIT
