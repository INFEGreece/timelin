# Eurovision Chronicle | Historical Archive

This application is built with Next.js 15, Firebase, and GenAI (Genkit). It is designed to be deployed using **Firebase App Hosting**, which automates the entire build and deployment process.

## Deployment Instructions for `timeline.infegreece.com`

You do **not** need to manually upload HTML files. Firebase App Hosting will build and host the application for you.

### 1. Connect to Firebase App Hosting
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: `studio-1816605125-5e14d`.
3. In the left-hand menu, navigate to **Build** > **App Hosting**.
4. Click **Get Started** and connect your GitHub repository.
5. Firebase will automatically detect the Next.js setup. It will create a hidden "build" process that runs every time you push code to GitHub.

### 2. Configure Custom Subdomain
1. Once the App Hosting backend is created, go to the **Settings** tab in the App Hosting dashboard.
2. Click **Connect Domain**.
3. Enter `timeline.infegreece.com`.
4. Firebase will provide **DNS records** (A or CNAME). You must add these to your DNS provider (e.g., your hosting panel for `infegreece.com`).

### 3. Update Firebase Authentication
For login to work on your custom domain:
1. In Firebase Console, go to **Build** > **Authentication**.
2. Click **Settings** > **Authorized domains**.
3. Add `timeline.infegreece.com` to the list.

### 4. Environment Variables
If you use the AI features, add your `GEMINI_API_KEY` in the **App Hosting** dashboard under the **Environment Variables** tab.

## Local Development
- `npm run dev`: Starts the local development server.
- `npm run genkit:dev`: Starts the Genkit UI for testing AI prompts.
