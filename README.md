# AEM Angular Interview Test

A simple Angular dashboard application developed for the AEM Enersol frontend technical assessment.

This project contains two main modules:

- Sign In
- Dashboard

## Features

- Reactive sign-in form with validation
- Authentication using the provided login API
- Bearer token stored in session storage
- HTTP interceptor for attaching the token to API requests
- Route guard to prevent unauthenticated access
- Dashboard data retrieved from API
- Donut chart and bar chart
- User table
- Sign-out functionality
- Responsive layout

## Technology Used

- Angular 14
- Angular CLI 14
- TypeScript
- Bootstrap 4
- Chart.js
- ng2-charts
- RxJS

## Getting Started

Install the project dependencies:

```bash
npm install