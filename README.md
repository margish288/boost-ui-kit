# Bootstrap UI Library Monorepo

A UI component library built with **Bootstrap 5** and **TypeScript**, designed to be used across **React**, **Vue**, and **Next.js**.  
Currently, React components are set up and tested in a Next.js App Router project.

## 📦 Monorepo Structure

```bash
bootstrap-ui-lib/
├── apps/
│   └── docs/
├── packages/
│   ├── core/
│   └── react/
├── turbo.json
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <your-repo-url> bootstrap-ui-lib
cd bootstrap-ui-lib
npm install
```

### 2. Build Core & React Packages

```bash
npx tsc -b packages/core packages/react
```

### 3. Link Packages in the Docs App

Inside apps/docs/package.json

```jsx
{
  "dependencies": {
    "@bootstrap-ui/react": "workspace:*",
    "@bootstrap-ui/core": "workspace:*"
  }
}
```

Now run `npm install`

### 4. Add Bootstrap to Docs App

`npm install bootstrap`

### 5. Import Bootstrap CSS (App Router)

```jsx
import "bootstrap/dist/css/bootstrap.min.css";
```

### 6. Test a Component

Edit `apps/docs/app/page.tsx` :

```jsx
"use client";

import { Button } from "@bootstrap-ui/react";

export default function Home() {
  return (
    <main className='p-4'>
      <h1 className='mb-4'>Test Bootstrap UI Library</h1>
      <Button variant='primary' size='lg' rounded>
        Hello from UI Library
      </Button>
    </main>
  );
}
```

### 7. Test a Component

From the root of the project `npm run dev` and it will spin-up the development server on port `https://localhost:3000`.
