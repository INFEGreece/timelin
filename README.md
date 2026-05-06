
# Eurovision Chronicle | Historical Archive

This application is built with Next.js 15, Firebase, and GenAI (Genkit).

## Deployment Guide for `timeline.infegreece.com` (Static Free Tier)

To host your website for free on Firebase Hosting without a dynamic server, follow these steps:

### 1. Prepare for Static Export
The project is already configured for static export in `next.config.ts`. This means when you build the app, it generates a folder of standard HTML/CSS/JS files.

### 2. Build the Project
In your terminal, run the following command:
```bash
npm run build
```
This will create a folder named `out` in your project root. **This folder contains your entire website.**

### 3. Initialize Firebase Hosting
If you haven't already, install the Firebase CLI and login:
```bash
npm install -g firebase-tools
firebase login
```

Then, initialize hosting in your project:
```bash
firebase init hosting
```
- **Project Setup:** Select your existing project (`studio-1816605125-5e14d`).
- **Public Directory:** Type `out` (This is critical! Do not use the default `public`).
- **Single Page App:** Type `Yes`.
- **GitHub Action:** Optional, but recommended for automatic updates.

### 4. Deploy to Firebase
Run the deployment command:
```bash
firebase deploy --only hosting
```

### 5. Connect your Subdomain
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Navigate to **Hosting** > **Add Custom Domain**.
3. Enter `timeline.infegreece.com`.
4. Firebase will provide you with **A Records** or a **CNAME**. 
5. Log into your domain registrar (where you bought infegreece.com) and add these DNS records.

### Important Note on AI Features
Because this is a **Static Export**:
- **Authentication & Firestore:** These will work perfectly! You can still log in and manage data.
- **AI "Historical Insight":** This feature uses "Server Actions" which require a dynamic server. On a static site, clicking "Reveal Fact" will show an error. To use AI on a static site, you would need to refactor the AI flows into client-side API calls to a separate Firebase Function (which may incur minimal costs).

## Curator Setup
1. Create a user in **Firebase Console > Authentication**.
2. Note their **UID**.
3. Create a document in **Firestore > roles_admin** where the Document ID is that **UID**.
4. Log in at `/admin/login/`.
