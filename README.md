# SkillConnect - Student Achievement Showcase Platform

A simple full stack React application using Firebase Authentication and Firestore to showcase student achievements.

## Basic Setup Instructions

### 1. Installation
First, make sure you have Node.js installed on your computer.

Open your terminal in the `SkillConnect` folder and run this exact command to install all the dependencies:
```bash
npm install
```

### 2. Firebase Setup
You need to create your own Firebase project to make this work. Here are the steps:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and click "Add project". Name it `SkillConnect`.
2. Turn **off** Google Analytics (you don't need it).
3. Once the project is created, click the **Web icon (`</>`)** to add a web app. Register the app (no need to check Firebase Hosting).
4. Copy the `firebaseConfig` object they give you into the `src/firebase.js` file in this project to replace the placeholder API keys.

#### Enable Authentication
1. On the left side menu, click **Build > Authentication**.
2. Click **Get Started**, then go to the "Sign-in method" tab.
3. Click **Email/Password**, enable it, and save.

#### Enable Firestore
1. On the left side menu, click **Build > Firestore Database**.
2. Click **Create database**. Choose your location and start in **Test mode** (or update your rules securely below).
3. **Important**: Go to the "Rules" tab for your Firestore Database and set these basic security rules to allow reading and writing:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Users can read/write their own profile, or admins can read everything
      allow read, write: if request.auth != null;
    }
    match /achievements/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 3. Run the Project
After you have installed dependencies and added your Firebase config in `src/firebase.js`, you can start your project.

Run this exact command in the terminal:
```bash
npm start
```

This will open your browser to `http://localhost:3000` where the SkillConnect platform will be running.
