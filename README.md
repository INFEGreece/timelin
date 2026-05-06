# Eurovision Chronicle | Historical Archive

This application is built with Next.js 15, Firebase, and GenAI (Genkit). It is designed to be deployed using **Firebase App Hosting**.

## Deployment Instructions for `timeline.infegreece.com`

To host your application on your specific subdomain, follow these steps:

### 1. Connect to Firebase App Hosting
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: `studio-1816605125-5e14d`.
3. In the left-hand menu, navigate to **Build** > **App Hosting**.
4. Click **Get Started** and connect your GitHub repository containing this code.
5. Follow the prompts to create your App Hosting backend. Firebase will automatically detect the Next.js setup and start a build.

### 2. Configure Custom Subdomain
1. Once the backend is created, go to the **App Hosting** dashboard for your project.
2. Click on the **Settings** tab (or look for the "Domains" section).
3. Click **Connect Domain**.
4. Enter your subdomain: `timeline.infegreece.com`.
5. Firebase will provide **DNS records** (typically A or CNAME records). You must add these records to your DNS provider (e.g., Cloudflare, GoDaddy, or your hosting panel for `infegreece.com`).

### 3. Update Firebase Authentication
For your login to work on the new subdomain, you must authorize it:
1. In the Firebase Console, go to **Build** > **Authentication**.
2. Click the **Settings** tab.
3. Click **Authorized domains** in the left sub-menu.
4. Click **Add domain** and enter `timeline.infegreece.com`.

### 4. Environment Variables
If you use any secret API keys (like `GEMINI_API_KEY` for AI features), ensure they are added in the **App Hosting** environment variables settings in the console.

## Local Development
- `npm run dev`: Starts the Next.js development server.
- `npm run genkit:dev`: Starts the Genkit UI for AI testing.
