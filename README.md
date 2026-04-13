# Zest

A modern Next.js 16 app showcasing a responsive landing page for an AI automation product called **Zest**.

## What’s Included

- `app/page.tsx`: main app entry using the Next.js App Router
- `app/components/Navbar.tsx`: responsive navigation with a mobile dropdown menu and `Menu` / `X` icons
- `app/components/HeroSection.tsx`: hero content with email capture and hero illustrations
- `app/globals.css`: global Tailwind CSS styling
- `public/`: static images used in the layout

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- `lucide-react` for icons

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `app/`
  - `page.tsx` – page shell and route
  - `components/`
    - `Navbar.tsx` – responsive header with mobile menu
    - `HeroSection.tsx` – landing hero section
- `public/` – static images used by the UI
- `app/globals.css` – global CSS setup
- `package.json` – dependencies and scripts

## Customization

- Edit `app/components/Navbar.tsx` to change nav links and mobile menu behavior
- Edit `app/components/HeroSection.tsx` to update the headline, copy, and CTA
- Add or replace images in `public/`

## Build

Create a production build with:

```bash
npm run build
```

Run the built app:

```bash
npm run start
```

