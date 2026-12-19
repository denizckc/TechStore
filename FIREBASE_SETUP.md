# Firebase Authentication setup

The project is configured for the Firebase project **`techstore-f937d`**. Its web app configuration is in `js/firebase.js` and is used by the browser Firebase SDK. Firebase web configuration is public client configuration; review API key restrictions and Firebase Security Rules in the Console. Never place service account keys, private credentials, passwords, or manually copied authentication tokens in this frontend repository.

## Enable the providers

1. Open [Firebase Console](https://console.firebase.google.com/) and select **techstore-f937d**.
2. Open **Build → Authentication → Sign-in method** (the console may label this **Sign-in providers**).
3. Enable **Email/Password**, save the change, and return to the sign-in method list.
4. Enable **Google**. Select a project support email when prompted, then save.
5. In Authentication, open **Settings → Authorized domains**. Add `localhost` for local development if it is not already listed.
6. After creating the GitHub repository, add the deployed hostname. GitHub Pages usually uses `OWNER.github.io`; use the exact hostname displayed for the project's deployment, or the hostname of a custom domain. Enter only the hostname, such as `owner.github.io`: do not enter `https://`, a page URL, or `/repository-name/`. The student must fill in the actual domain here: **`[ADD THE ACTUAL GITHUB PAGES HOSTNAME]`**.

## Test locally

1. Start a static server from the project root, for example `python -m http.server 8000`.
2. Visit `http://localhost:8000/login.html`.
3. Select **Create account**, provide a valid email, a password with at least 6 characters, and an optional display name. Submit, then sign out and test the sign-in tab.
4. Select **Continue with Google**. Approve the Google account prompt. The browser session should persist as you navigate between pages; the navigation shows the account name/email. Test sign-out from the account page.
5. Local Google authentication requires the provider to be enabled and `localhost` to be an authorized domain. A browser pop-up blocker can also prevent the popup. The app uses Firebase's `signInWithPopup` and a Firebase redirect fallback only for popup-blocked or unsupported popup environments.

## Publish using GitHub Pages

1. Create a GitHub repository. The repository name and owner are student-supplied: **`[OWNER]`** and **`[REPOSITORY]`**.
2. Commit and push the contents of this `TECHSTORE` folder to the repository's publishing branch.
3. In the repository, open **Settings → Pages**, choose the branch and root folder, then save. Wait for GitHub to publish the site.
4. Copy the hostname from the deployed URL. Add that hostname (not the repository path) to Firebase Authentication's authorized domains as described above.
5. Open the published site, create/sign in to an account, test Google sign-in, and verify that account state is shown after navigating to the shop and cart.
6. Student deployment URL to record after publishing: **`[ADD THE DEPLOYED GITHUB PAGES URL]`**.

## Troubleshooting

- **`auth/unauthorized-domain`**: In Firebase Console → Authentication → Settings → Authorized domains, add the hostname from the address bar. For GitHub Pages project sites this is normally the shared `OWNER.github.io` hostname, not the full URL or repository path. Make sure you use the same hostname as the page currently open.
- **`auth/operation-not-allowed`**: Enable the requested provider (Email/Password or Google) under Authentication → Sign-in method and save.
- **Popup closed**: Start Google sign-in again and complete the Google account prompt. Closing the window cancels sign-in.
- **Popup blocked**: Allow pop-ups for the local or deployed site and retry. The code attempts redirect sign-in if the browser reports that popups are blocked or unsupported.
- **Google provider setup prompt**: Configure the support email in the Google provider settings and save.
- **Firebase module/connection error**: Check internet access and the browser network panel; the Firebase SDK is imported from Google's versioned CDN.

Google sign-in is implemented in the source, but it should only be described as operational after the provider has been enabled and the exact deployed hostname has been authorized and tested.
