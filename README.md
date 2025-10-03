# Nylas Connect React SPA Quickstart

A minimal React SPA demonstrating the power and simplicity of the `@nylas/connect` SDK.

## Features

- 🚀 One-line SDK setup
- 🔐 Secure popup authentication flow
- ✨ Automatic callback handling
- 📧 Instant access to grant information
- 🎨 Beautiful dark mode UI with Tailwind CSS

## Prerequisites

- Node.js (v18 or higher recommended)
- A Nylas account and Client ID ([Sign up here](https://dashboard.nylas.com/))

## Quick Start

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up your environment variables:**

Copy `env.example` to `.env` and add your Nylas Client ID:

```bash
cp env.example .env
```

Then edit `.env`:

```env
VITE_NYLAS_CLIENT_ID=your_actual_client_id_here
```

> Get your Client ID from the [Nylas Dashboard](https://dashboard.nylas.com/)

3. **Run the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to the URL shown in the terminal (typically `http://localhost:5173`)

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

## Learn More

- [Nylas Documentation](https://developer.nylas.com)
- [Nylas Connect SDK](https://www.npmjs.com/package/@nylas/connect)
- [Nylas Dashboard](https://dashboard.nylas.com/)

## License

MIT

---

Built with ❤️ using Nylas Connect
