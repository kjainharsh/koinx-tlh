# KoinX - Tax Loss Harvesting Tool

A responsive React application for tax loss harvesting built for the KoinX Frontend Intern Assignment.

## Live Demo
[View Live](https://koinx-tlh-nu.vercel.app/)

## Screenshots
![App Screenshot](./screenshots/appImage_1.png)
![App Screenshot](./screenshots/appImage_2.png)

## Tech Stack
- React + Vite
- Tailwind CSS v3
- Context API + useReducer

## Features
- Pre & After Harvesting capital gains cards
- Real-time updates on holding selection
- Short/Long term gain sorting
- View All holdings toggle
- Mobile responsive
- Loading states
- Collapsible disclaimer accordion

## Setup Instructions

### Prerequisites
- Node.js v20+
- npm

### Installation
```bash
git clone https://github.com/kjainharsh/koinx-tlh.git
cd koinx-tlh
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Assumptions
- Mock APIs are simulated using Promises with a delay inside the React app
- Duplicate coin tickers (e.g. two USDC) are differentiated by coinName
- Savings banner shows only when post-harvesting realised gains < pre-harvesting
- Selecting a holding with positive gain adds to profits; negative gain adds to losses