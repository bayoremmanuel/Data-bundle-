# Framework-Specific Implementation Guide

This document provides detailed implementation instructions for integrating Vercel Speed Insights with different frameworks.

## Next.js

### App Router (Next.js 13.5+)

For modern Next.js with App Router, add the `SpeedInsights` component to your root layout:

**TypeScript (app/layout.tsx):**
```tsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Next.js</title>
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

**JavaScript (app/layout.jsx):**
```jsx
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Next.js</title>
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### App Router Legacy (Next.js 13.0 - 13.4)

For older versions of Next.js 13, use the React import with a dedicated component:

**insights.tsx:**
```tsx
"use client";

import { SpeedInsights } from "@vercel/speed-insights/react";
import { usePathname } from "next/navigation";

export function Insights() {
  const pathname = usePathname();

  return <SpeedInsights route={pathname} />;
}
```

**app/layout.tsx:**
```tsx
import type { ReactNode } from "react";
import { Insights } from "./insights";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Next.js</title>
      </head>
      <body>
        {children}
        <Insights />
      </body>
    </html>
  );
}
```

### Pages Router

For Next.js with Pages Router, add the component to `_app.tsx`:

**pages/_app.tsx:**
```tsx
import type { AppProps } from 'next/app';
import { SpeedInsights } from '@vercel/speed-insights/next';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights />
    </>
  );
}

export default MyApp;
```

### Pages Router Legacy (Next.js < 13.5)

For older versions, import from React and pass the route pathname:

**pages/example-component.tsx:**
```tsx
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useRouter } from "next/router";

export default function Layout() {
  const router = useRouter();

  return <SpeedInsights route={router.pathname} />;
}
```

## Create React App

**App.tsx:**
```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <div>
      {/* ... */}
      <SpeedInsights />
    </div>
  );
}
```

## Remix

**app/root.tsx:**
```tsx
import { SpeedInsights } from '@vercel/speed-insights/remix';

export default function App() {
  return (
    <html lang="en">
      <body>
        {/* ... */}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

## SvelteKit

**src/routes/+layout.ts:**
```ts
import { injectSpeedInsights } from "@vercel/speed-insights/sveltekit";

injectSpeedInsights();
```

## Vue

**src/App.vue:**
```vue
<script setup lang="ts">
import { SpeedInsights } from '@vercel/speed-insights/vue';
</script>

<template>
  <SpeedInsights />
</template>
```

## Nuxt

**layouts/default.vue:**
```vue
<script setup lang="ts">
import { SpeedInsights } from '@vercel/speed-insights/vue';
</script>

<template>
  <SpeedInsights />
</template>
```

## Astro

**BaseHead.astro:**
```astro
---
import SpeedInsights from '@vercel/speed-insights/astro';
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="title" content={title} />
<meta name="description" content={description} />

<SpeedInsights />
```

### With beforeSend Hook

To remove sensitive information from URLs before sending data:

```astro
---
import SpeedInsights from '@vercel/speed-insights/astro';
const { title, description } = Astro.props;
---
<title>{title}</title>
<meta name="title" content={title} />
<meta name="description" content={description} />

<script is:inline>
  function speedInsightsBeforeSend(data){
    console.log("Speed Insights before send", data)
    return data;
  }
</script>
<SpeedInsights />
```

## Other Frameworks

For frameworks not listed above, use the `injectSpeedInsights` function:

**main.ts:**
```ts
import { injectSpeedInsights } from "@vercel/speed-insights";

injectSpeedInsights();
```

## HTML

For plain HTML projects, add the script tag before the closing `</body>` tag:

```html
<script>
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
</script>
<script defer src="/_vercel/speed-insights/script.js"></script>
```

## Key Points

- The `SpeedInsights` component is a wrapper around the tracking script
- It offers seamless integration with your framework of choice
- For older versions of frameworks, use the `react` import with pathname tracking
- For HTML implementations, no package installation is needed
- The `beforeSend` hook (Astro) allows you to filter sensitive data before sending
