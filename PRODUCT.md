# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people deciding whether to hire or partner with Incuzentric, a U.S. LLC founded by Carlos Zubiate. They arrive from a link (the founder's profile, a product footer, a conversation) and want to know within seconds what the company builds, whether it ships real products, and how to reach it.

Secondary: visitors coming from Incuzentric's own products (Amorea, HardBlog) who want to see who is behind them.

## Product Purpose

Incuzentric is a software studio: it designs, builds and operates its own products, and offers the same capability to small and mid-sized U.S. businesses. The landing page succeeds when a visitor understands that the studio ships and runs real products end to end, can open those products, and knows how to start a conversation.

## Positioning

Confirmed by the owner (2026-12-19): lead as a studio that builds products. The products are the proof; client services are a secondary section, not the headline.

## Operating Context

Static site on GitHub Pages (repo Zubi48/incuzentric, CNAME incuzentric.com). The products run on the owner's own infrastructure (Docker, Woodpecker CI).

## Capabilities and Constraints

- **Amorea** (https://amorea.net): digital wedding invitations with guest management. Couples build an invitation, send it by link, email or WhatsApp, and see who is coming in one live list: parties and plus-ones, RSVP dashboard, automatic reminders, digital cash gifts inside the invitation (Stripe Connect). Bilingual EN/ES. Free to start; one-time price per wedding. Pre-launch: self sign-up is still off in production. Built with ASP.NET Core / C#, SQL Server, TypeScript, Stripe.
- **HardBlog** (https://hardblog.net): Spanish-language science and technology blog (cloud computing, DevOps & CI/CD, software, freelancing), with its own editor, a memes section, a GNews-fed news desk and AI-assisted drafting. Motto: "Imaginado por un humano, administrado por IA." Built with ASP.NET Core / C#, SQL Server.
- **Services** (from the previous site, kept as a secondary section): technology implementation (cloud, architecture, data, cybersecurity), consulting and compliance, talent incubator and training, job placement, entrepreneurial support. Historic focus: healthcare and financial SMEs.
- Static HTML/CSS/JS only; GitHub Pages does not run PHP, so the old `forms/contact.php` cannot send mail.
- **Contact:** undecided (owner, 2026-12-19). No email is published; the contact section carries a marked placeholder for the owner to fill in.
- **Language:** English (owner, 2026-12-19).

## Brand Commitments

- Name INCUZENTRIC; logo `assets/img/logoIncu.png` (hexagon mark, teal #4E9F96 on near-black), tagline "Technology Hub Incubator". Favicon `assets/img/favIconIn.png`.

## Evidence on Hand

- Live products amorea.net and hardblog.net; screenshots captured from the live sites on 2026-12-19 in `assets/img/releases/`.
- Founder: Carlos Zubiate, 9+ years in technology services; photo `assets/img/Profile.png`.
- Absences: no client logos, testimonials, customer counts, awards, address or phone. The old template's placeholders were never real; do not reuse or invent them.

## Product Principles

1. Show shipped work before describing services.
2. Every product links to the live product.
3. Small studio, honest scale: no invented clients, numbers or team.
