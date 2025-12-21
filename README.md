# Data Bundle with Vercel Speed Insights

This repository contains example implementations and documentation for integrating **Vercel Speed Insights** into your projects across multiple frameworks.

## Overview

Vercel Speed Insights helps you monitor and optimize your application's performance. It collects Web Vitals metrics from your real users and provides detailed insights in the Vercel dashboard.

## Quick Start

1. **Read the Getting Started Guide**: See [GETTING_STARTED.md](./GETTING_STARTED.md) for step-by-step setup instructions.

2. **Choose Your Framework**: Check the [FRAMEWORKS.md](./FRAMEWORKS.md) file or look at the `/examples` directory for framework-specific implementation examples.

3. **Install the Package**:
   ```bash
   npm install @vercel/speed-insights
   # or
   pnpm install @vercel/speed-insights
   # or
   yarn add @vercel/speed-insights
   # or
   bun add @vercel/speed-insights
   ```

4. **Add to Your App**: Integrate the SpeedInsights component following your framework's example.

5. **Deploy**: Deploy your application to Vercel and enable Speed Insights in your project settings.

## Supported Frameworks

- ✅ **Next.js** (App Router & Pages Router)
- ✅ **Create React App**
- ✅ **Remix**
- ✅ **SvelteKit**
- ✅ **Vue**
- ✅ **Nuxt**
- ✅ **Astro**
- ✅ **Other Frameworks**
- ✅ **Plain HTML**

## Project Structure

```
.
├── examples/
│   ├── nextjs-app-dir/          # Next.js 13.5+ App Router
│   ├── nextjs-app-dir-legacy/   # Next.js 13.0-13.4 App Router
│   ├── nextjs-pages-dir/        # Next.js Pages Router
│   ├── nextjs-pages-dir-legacy/ # Next.js Pages Router (< 13.5)
│   ├── create-react-app/        # Create React App examples
│   ├── remix/                   # Remix examples
│   ├── sveltekit/              # SvelteKit examples
│   ├── vue/                     # Vue examples
│   ├── nuxt/                    # Nuxt examples
│   ├── astro/                   # Astro examples
│   ├── other/                   # Other frameworks
│   └── html/                    # Plain HTML
├── GETTING_STARTED.md           # Setup and prerequisites
├── FRAMEWORKS.md                # Detailed framework guides
├── package.json                 # Project dependencies
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## Key Features

- 📊 **Real User Monitoring**: Collect Web Vitals metrics from your actual users
- 🎯 **Performance Insights**: Get detailed performance data in the Vercel dashboard
- 🔍 **Framework-Agnostic**: Works with any JavaScript framework
- 🛡️ **Privacy-Focused**: Respects user privacy with configurable data filters
- 📈 **Real-Time Data**: Monitor performance trends as they happen

## Prerequisites

- A Vercel account ([sign up for free](https://vercel.com/signup))
- A Vercel project
- Vercel CLI installed (optional but recommended)

## Next Steps

1. **Enable Speed Insights**: Go to your Vercel project dashboard and enable Speed Insights
2. **Add to Your App**: Follow the framework-specific guide in [FRAMEWORKS.md](./FRAMEWORKS.md)
3. **Deploy**: Deploy your application to Vercel
4. **Monitor**: View your metrics in the Vercel dashboard after users visit your site

## Learn More

- 📖 [Speed Insights Package Documentation](/docs/speed-insights/package)
- 📈 [Understanding Metrics](/docs/speed-insights/metrics)
- 🔒 [Privacy & Compliance](/docs/speed-insights/privacy-policy)
- 💰 [Pricing & Limits](/docs/speed-insights/limits-and-pricing)
- 🆘 [Troubleshooting](/docs/speed-insights/troubleshooting)

## License

MIT
