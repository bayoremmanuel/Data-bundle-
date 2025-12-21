# Getting started with Speed Insights

This guide will help you get started with using Vercel Speed Insights on your project, showing you how to enable it, add the package to your project, deploy your app to Vercel, and view your data in the dashboard.

## Prerequisites

- A Vercel account. If you don't have one, you can [sign up for free](https://vercel.com/signup).
- A Vercel project. If you don't have one, you can [create a new project](https://vercel.com/new).
- The Vercel CLI installed. If you don't have it, you can install it using the following command:

```bash
npm i -g vercel
# or
pnpm i -g vercel
# or
yarn global add vercel
# or
bun i -g vercel
```

## Setup Steps

### 1. Enable Speed Insights in Vercel

On the [Vercel dashboard](https://vercel.com/dashboard), select your Project followed by the **Speed Insights** tab. Then, select **Enable** from the dialog.

> **Note:** Enabling Speed Insights will add new routes (scoped at `/_vercel/speed-insights/*`) after your next deployment.

### 2. Add `@vercel/speed-insights` to your project

Using the package manager of your choice, add the `@vercel/speed-insights` package to your project:

```bash
npm i @vercel/speed-insights
# or
pnpm i @vercel/speed-insights
# or
yarn add @vercel/speed-insights
# or
bun add @vercel/speed-insights
```

### 3. Add the `SpeedInsights` component to your app

The implementation differs based on your framework. See the example files in this repository for your specific framework.

### 4. Deploy your app to Vercel

You can deploy your app to Vercel's global CDN by running:

```bash
vercel deploy
```

Alternatively, you can [connect your project's git repository](https://vercel.com/docs/git#deploying-a-git-repository), which will enable Vercel to deploy your latest pushes and merges to main.

### 5. View your data in the dashboard

Once your app is deployed and users have visited your site, you can view the data in the dashboard by going to your [dashboard](https://vercel.com/dashboard), selecting your project, and clicking the **Speed Insights** tab.

## Next steps

Now that you have Vercel Speed Insights set up, you can explore the following topics to learn more:

- [Learn how to use the `@vercel/speed-insights` package](https://vercel.com/docs/speed-insights/package)
- [Learn about metrics](https://vercel.com/docs/speed-insights/metrics)
- [Read about privacy and compliance](https://vercel.com/docs/speed-insights/privacy-policy)
- [Explore pricing](https://vercel.com/docs/speed-insights/limits-and-pricing)
- [Troubleshooting](https://vercel.com/docs/speed-insights/troubleshooting)
