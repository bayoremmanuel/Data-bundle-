import { SpeedInsights } from "@vercel/speed-insights/next";
import type { ReactNode } from "react";

export const metadata = {
  title: "Data Bundle with Speed Insights",
  description: "Performance monitoring with Vercel Speed Insights",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
