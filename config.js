// Firebase Configuration File
// This file contains the Firebase configuration for the School ERP System

// TODO: Replace these placeholder values with your actual Firebase configuration
// You can get these values from your Firebase Console:
// 1. Go to https://console.firebase.google.com/
// 2. Select your project or create a new one
// 3. Go to Project Settings > General > Your apps
// 4. Add a web app if you haven't already
// 5. Copy the configuration object from the Firebase SDK snippet

const firebaseConfig = {
    // Your Firebase API key
    apiKey: "your-firebase-api-key-here",

    // Your Firebase Auth domain (usually: your-project-id.firebaseapp.com)
    authDomain: "your-project-id.firebaseapp.com",

    // Your Firebase project ID
    projectId: "your-project-id",

    // Your Firebase storage bucket (usually: your-project-id.appspot.com)
    storageBucket: "your-project-id.appspot.com",

    // Your Firebase messaging sender ID
    messagingSenderId: "123456789012",

    // Your Firebase app ID
    appId: "1:123456789012:web:abcdef1234567890abcdef"
};

// Database collections structure for Firestore
// You can use this as a reference for your database structure

/*
Collection: students
Document structure:
{
    id: string,
    name: string,
    class: string,
    section: string,
    rollNumber: string,
    email: string,
    phone: string,
    address: string,
    guardianName: string,
    guardianPhone: string,
    admissionDate: string (YYYY-MM-DD),
    createdAt: timestamp,
    updatedAt: timestamp
}

Collection: staff
Document structure:
{
    id: string,
    name: string,
    department: string,
    position: string,
    email: string,
    phone: string,
    address: string,
    joiningDate: string (YYYY-MM-DD),
    qualification: string,
    salary: number,
    createdAt: timestamp,
    updatedAt: timestamp
}

Collection: marks
Document structure:
{
    id: string,
    studentId: string,
    subject: string,
    marks: number,
    totalMarks: number,
    grade: string,
    term: string,
    createdAt: timestamp,
    updatedAt: timestamp
}

Collection: certificates
Document structure:
{
    id: string,
    studentId: string,
    studentName: string,
    type: string,
    description: string,
    issueDate: string (YYYY-MM-DD),
    createdAt: timestamp,
    updatedAt: timestamp
}

Collection: users (for authentication)
Document structure:
{
    uid: string,
    email: string,
    displayName: string,
    role: string (admin, teacher, staff),
    createdAt: timestamp,
    updatedAt: timestamp
}
*/

// Firebase Security Rules for Firestore
// Add these rules to your Firestore security rules in the Firebase Console

/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read and write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }

    // More specific rules (optional)
    match /students/{studentId} {
      allow read, write: if request.auth != null;
    }

    match /staff/{staffId} {
      allow read, write: if request.auth != null;
    }

    match /marks/{markId} {
      allow read, write: if request.auth != null;
    }

    match /certificates/{certId} {
      allow read, write: if request.auth != null;
    }

    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
*/

// Firebase Storage Rules
// Add these rules to your Firebase Storage security rules

/*
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
*/

export default firebaseConfig;