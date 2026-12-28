# FamilyCare – React + Firebase REST APIs

FamilyCare is a beginner-friendly family organizer. Users can sign up, log in, and manage family members, medicine records and doctor appointments.

## Features
- Signup, login and logout using Firebase Authentication REST API.
- Save and load each user's records using Firebase Realtime Database REST API.
- Add, edit and delete family members.
- Add, edit and delete medicine records.
- Add, edit and delete doctor appointments.
- Dashboard totals and upcoming appointments.
- Responsive layout.

## Technology
React, JavaScript, CSS, Vite, Firebase Authentication REST API and Firebase Realtime Database REST API. No Firebase JavaScript SDK is used.

## Firebase setup
1. Open Firebase Console and select your `jobtrack-capstone` project.
2. Go to **Authentication → Sign-in method** and enable **Email/Password**.
3. Go to **Realtime Database → Rules**.
4. Add the following `familycare` section to your existing root rules and publish it:

```json
{
  "rules": {
    "familycare": {
      "users": {
        "$uid": {
          ".read": "auth != null && auth.uid === $uid",
          ".write": "auth != null && auth.uid === $uid"
        }
      }
    }
  }
}
```

**Important:** If this database is already used by JobTrack, do not replace its existing rules. Merge the `familycare` section into the existing root `rules` object and keep the JobTrack rules. Each FamilyCare user's data is stored separately at `familycare/users/USER_UID/`.

## Environment variables
The `.env` file is configured with the Firebase Web API key and Realtime Database URL you supplied earlier. `.env` is excluded from Git by `.gitignore`.

For another Firebase project, copy `.env.example` to `.env` and enter that project's Web API key and Realtime Database URL. `VITE_` values are included in the browser build; a Firebase Web API key is not a database password. Secure data with Firebase Authentication and Database Rules. Never put a service-account key or database secret in frontend code.

## Run in VS Code
```bash
npm install
npm run dev
```
Open the local URL printed in the terminal, usually `http://localhost:5173`.

## Build
```bash
npm run build
```
Deploy the `dist` folder using Vercel or Netlify. Add the same two environment variables in the hosting provider's project settings before building.

## Demo video flow
1. Sign up with a test email.
2. Log out and log in again.
3. Add a family member.
4. Add a medicine record for that member.
5. Add a doctor appointment.
6. Edit and delete a record.
7. Refresh the page to confirm data is saved in Firebase.

Use sample data only. This is a learning/demo organizer, not a secure medical-record system or a source of medical advice.
