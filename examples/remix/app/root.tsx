import { SpeedInsights } from '@vercel/speed-insights/remix';

export default function App() {
  return (
    <html lang="en">
      <head>
        <title>Remix with Speed Insights</title>
      </head>
      <body>
        <h1>Remix App with Speed Insights</h1>
        <p>This demonstrates Speed Insights integration in a Remix project.</p>
        <SpeedInsights />
      </body>
    </html>
  );
}
