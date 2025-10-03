# Nylas Connect React SPA Quickstart

A minimal React SPA demonstrating the power and simplicity of the `@nylas/connect` SDK.

![Screenshot of the application](/diagrams/app-screenshot.png)

## Features

- 🚀 One-line SDK setup
- 🔐 Secure popup authentication flow
- ✨ Automatic callback handling
- 📧 Instant access to grant information
- 🎨 Beautiful dark mode UI with Tailwind CSS

## Prerequisites

- Node.js (v18 or higher recommended)
- A Nylas account and Client ID ([Sign up here](https://dashboard.nylas.com/))
- **Important:** You must configure a callback redirect URI in your Nylas Dashboard before the authentication flow will work

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure callback URI in Nylas Dashboard

**This step is required before authentication will work.**

1. Go to your [Nylas Dashboard](https://dashboard.nylas.com/)
2. Navigate to your application settings
3. Add a callback URI that matches your local development URL

For local development, add:
```
http://localhost:8080
```

Or if the port is different (check your terminal output):
```
http://localhost:5174
```

> **Note:** The callback URI must match your application's origin exactly. You can add multiple URIs for different environments (development, staging, production).

![Callback URI Configuration](/diagrams/dashboard-callback-uri.png)

### 3. Set up your environment variables

Copy `env.example` to `.env` and add your Nylas Client ID:

```bash
cp env.example .env
```

Then edit `.env`:

```env
VITE_NYLAS_CLIENT_ID=your_actual_client_id_here
```

> Get your Client ID from the [Nylas Dashboard](https://dashboard.nylas.com/)

### 4. Run the development server

```bash
npm run dev
```

### 5. Open your browser

Navigate to the URL shown in the terminal (typically `http://localhost:8080` or `http://localhost:5174`)

## How It Works

This demo showcases the simplicity of `@nylas/connect`:

### 1. Setup (One Line!)

```typescript
const nylas = new NylasConnect({
  clientId: "YOUR_CLIENT_ID",
  redirectUri: window.location.origin,
});
```

### 2. Handle Callbacks

```typescript
await nylas.callback();
```

### 3. Connect with One Click

```typescript
try {
  const grant = await nylas.connect({ method: 'popup' });
  console.log(grant.id, grant.provider, grant.grantInfo?.name);
} catch (error) {
  console.error('Connection failed:', error.message);
}
```

## Project Structure

```
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Tailwind CSS imports
├── env.example          # Environment variable template
└── package.json         # Dependencies and scripts
```

## What You'll See

1. **Initial View**: A clean interface with a "Connect Your Account" button
2. **Authentication**: Click the button to open a secure popup for account connection
3. **Success View**: After successful connection, see:
   - User's full name
   - Email address
   - Grant ID
   - Provider information
   - Option to clear the session

## Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **@nylas/connect** - Email connectivity SDK

## Troubleshooting

### Authentication not working?

**Most common issue:** The callback URI in your Nylas Dashboard doesn't match your application's URL.

Make sure:
1. The callback URI is configured in your [Nylas Dashboard](https://dashboard.nylas.com/)
2. The URI matches exactly (including protocol and port): `http://localhost:8080` or `http://localhost:5174`
3. You've restarted the dev server after adding the callback URI
4. Your `VITE_NYLAS_CLIENT_ID` environment variable is set correctly

### Port conflicts

If Vite uses a different port (e.g., 5174 instead of 8080), make sure to add that exact port to your callback URIs in the Nylas Dashboard.

## Learn More

- [Nylas Documentation](https://developer.nylas.com)
- [Nylas Connect SDK](https://www.npmjs.com/package/@nylas/connect)
- [Nylas Dashboard](https://dashboard.nylas.com/)

## License

MIT

---

Built with ❤️ using Nylas Connect
