# AEM Electron Interview Test

An Electron desktop application developed for the AEM Enersol technical
assessment. It reuses the Angular web application from the previous test and
adds desktop packaging and local authentication through PouchDB.

## Features

- Electron desktop window with a secure, isolated renderer
- Reactive sign-in form with validation
- Online authentication using the provided login API
- Hashed local credential storage using PouchDB
- PouchDB login fallback when the API login is unavailable or rejected
- Route guards for the dashboard and tagging input pages
- Bearer-token HTTP interceptor for online sessions
- Dashboard with donut chart, bar chart, and user table
- Custom tagging input for reactive forms and `ngModel`
- Navigation and sign-out functionality
- Responsive layout

## Technology

- Electron
- Angular 14 and TypeScript
- PouchDB
- Bootstrap 4
- Chart.js and ng2-charts
- RxJS

## Authentication Flow

1. The application sends the submitted credentials to the login API.
2. After a successful API login, it stores the username and a salted PBKDF2
   password hash in the local PouchDB database.
3. If the API login fails, it validates the submitted credentials against the
   locally stored record.
4. A local login is only possible after that user has completed at least one
   successful online login on the same computer.

Plain-text passwords are never stored in PouchDB.

## Getting Started

Install the dependencies:

```bash
npm install
```

Run the Angular application in a browser:

```bash
npm start
```

Run the desktop application with live Angular development:

```bash
npm run desktop:dev
```

Build Angular and open the production desktop version:

```bash
npm run desktop
```

## Windows Installer

Create a Windows installer from a Windows machine:

```bash
npm run package:win
```

The generated installer will be available in the `release` folder.

## Local Login Test

1. Start the desktop application while connected to the internet.
2. Sign in once using valid API credentials.
3. Sign out.
4. Disconnect the internet connection.
5. Sign in again using the same credentials.
6. The route guard will allow access through the PouchDB fallback.

Dashboard data still requires the remote dashboard API.
