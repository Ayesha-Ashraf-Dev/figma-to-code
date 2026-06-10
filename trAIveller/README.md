# TrAIveller.AI - Confirmation Page

A responsive confirmation page built with Next.js App Router, TypeScript, Tailwind CSS v4, and ESLint.

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- ESLint (next/core-web-vitals + next/typescript)

## Project Structure

```
app/
	components/
		AppFooter.tsx
		CheckoutHeader.tsx
		ConfirmationMain.tsx
	globals.css
	layout.tsx
	page.tsx
public/
	Lisbon.png
	logo.png
```

## Getting Started

Install dependencies and run locally:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Available Scripts

- `npm run dev` - start development server
- `npm run lint` - run ESLint checks
- `npm run build` - build for production
- `npm run start` - run production build

## Code Quality Notes

- Strict TypeScript mode is enabled.
- Components are split by responsibility (`header`, `main content`, `footer`).
- Styling uses shared CSS variables in `app/globals.css` for consistent design tokens.
- Semantic HTML and accessible attributes are used for better usability.

## Review Checklist

Run these before submitting:

```bash
npm run lint
npm run build
```
