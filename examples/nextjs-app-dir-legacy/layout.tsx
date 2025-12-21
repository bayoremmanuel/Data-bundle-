import type { ReactNode } from "react";
import { Insights } from "./insights";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Next.js with Speed Insights</title>
      </head>
      <body>
        {children}
        <Insights />
      </body>
    </html>
  );
}
