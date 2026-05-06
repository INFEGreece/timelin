
# Eurovision Chronicle | Historical Archive

This application is built with Next.js 15, Firebase, and GenAI (Genkit).

## Deployment Instructions for `timeline.infegreece.com` (Static Hosting)

If you wish to use the **free tier** of Firebase Hosting (Standard) and avoid the costs of a dynamic server:

### 1. Build the Static Files
1. Run `npm run build` in your local environment.
2. Next.js will generate a folder named `out` in your project root. This folder contains all the HTML, CSS, and JavaScript files for your website.

### 2. Deploy via Firebase CLI
1. Install the Firebase CLI if you haven't: `npm install -g firebase-tools`.
2. Login: `firebase login`.
3. Initialize your project: `firebase init hosting`.
   - Select your project: `studio-1816605125-5e14d`.
   - When asked for the public directory, type `out`.
   - Configure as a single-page app? `Yes`.
   - Set up automatic builds with GitHub? `Yes` (recommended).
4. Deploy: `firebase deploy --only hosting`.

### 3. Connect Your Subdomain
1. In the [Firebase Console](https://console.firebase.google.com/), go to **Hosting**.
2. Click **Add Custom Domain**.
3. Enter `timeline.infegreece.com`.
4. Follow the DNS instructions provided to verify ownership and point your domain to the static files.

### 4. Important Trade-offs
- **Static Auth & Firestore:** The login and data fetching will work perfectly on a static site.
- **AI Features:** The "Historical Context AI" features use Server Actions, which **will not work** in a static export. To keep AI, you would need to use Firebase App Hosting (Blaze Plan).

## Curator Login Data
To log in as a curator:
1. Go to your **Firebase Console > Authentication** and manually add a user with an email and password.
2. Go to **Firestore > roles_admin** and create a document where the **ID is the UID** of the user you just created.
3. You can then log in at `/admin/login`.
