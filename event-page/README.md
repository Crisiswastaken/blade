# AI × Design Meetup @ Razorpay — rebuilt in Blade

A faithful, light-theme rebuild of the event's Luma page using **only** Razorpay's
[Blade](https://blade.razorpay.com) design system — components and design tokens, no
raw hex, no magic pixel values.

The Level 1 deliverable is **[`src/EventPage.tsx`](./src/EventPage.tsx)**.

## Run it

```bash
npm install --legacy-peer-deps   # RN peer dep needs the legacy resolver on web
npm run dev                       # local dev server
npm run build                     # tsc typecheck + production build
```

> `--legacy-peer-deps` is required because Blade pulls in a React Native peer
> (`@floating-ui/react-native`) that requests React 19; the web app runs React 18.

## What it covers (from the brief)

- Cover + title — `AI × Design Meetup @ Razorpay`
- When — Wed, 24 Jun · 7:30–11:00 PM · Where — Razorpay Arena Office, Koramangala
- RSVP state — "You're In" + My Ticket, with a live `Indicator`
- Hosts (avatars) + "64 going" social proof (`AvatarGroup`)
- About + Schedule sections
- Primary action (**Add to Calendar**, downloads a real `.ics`) + Invite a friend

## Design decisions

- **Tokens only.** Every color, space, radius and elevation is a Blade token. The page
  surface is `surface.background.gray.subtle`; panels are white `Card`s; the cover uses
  `surface.background.primary.intense` (Razorpay azure) with `staticWhite` text.
- **Reusable, theme-agnostic API.** The page is driven by a typed `EventData` object, so
  the same component renders any event. Nothing is hard-coded into the layout.
- **Accessible.** Semantic `h1`/`h2`, labelled controls, `Indicator` accessibility labels,
  contrast-safe token pairings, and `size="large"` buttons for ≥44px touch targets.
- **Responsive.** Single column on mobile, two columns (`flexDirection` `base` → `l`) on
  desktop.
- **Signature moment.** The "You're In" RSVP card — a live status, one obvious primary
  action, and instant feedback when the calendar invite downloads.

## Stretch goals included

- Add-to-calendar `.ics` generation and download (no backend).
- Real interaction states (Follow toggle, calendar success `Badge`, hover/press/focus from
  Blade components).
