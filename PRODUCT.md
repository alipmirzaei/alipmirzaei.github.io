# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

AI and Data Science researchers, university faculty and advisors, engineering recruiters, and open-source collaborators evaluating Ali Mirzaei's machine learning research, codebases, and academic track.

## Product Purpose

A personal research and engineering portfolio for Ali Mirzaei (`@alipmirzaei`) that presents his AI/Data Science research interests, featured GitHub repositories, core technical stack, academic credentials (SBU & FUM), interactive CLI exploration, and direct Formspree-backed contact.

## Positioning

Pairs reproducible ML research evidence and repository benchmarks with an authentic developer workflow experience—including a keyboard-accessible interactive terminal (`~`) and subtle Web Audio tactile feedback—within a clean, single-column GitHub-inspired interface.

## Operating Context

Single-column responsive web application built with React 19, Vite, and Tailwind CSS v4, deployed statically to GitHub Pages (`https://alipmirzaei.github.io`) via GitHub Actions.

## Capabilities and Constraints

- Preserve all existing sections and data structures (`src/data/portfolioData.ts`): Hero/Overview, Core Skills & Technical Stack (expandable skill categories), Focus & Research Interests + Filterable Featured Repositories, Academic Background (SBU M.Sc. & FUM B.Sc.), Contact Channels + Collapsible Formspree Form (`https://formspree.io/f/xaewgppg`), Footer, and Interactive Terminal Modal (`~` / header CTA).
- Maintain a full-width single-column layout flow matching the existing page structure.
- Preserve Web Audio tactile feedback (`src/utils/audio.ts`) with mute toggle persisted in `localStorage`.
- Previous cyberpunk design is preserved on Git branch `archive/cyberpunk-ui` and tag `v1-cyberpunk-ui`.

## Brand Commitments

- Identity: Ali Mirzaei (`@alipmirzaei`), AI & Data Science Researcher.
- Visual Anchor: GitHub UI design language (Primer Dark / Midnight Slate) harmonized with the user's GitHub profile avatar (`public/assets/avatar.jpg` — deep midnight slate-navy `#0d1117`–`#1d263b`, charcoal hoodie `#1f242c`, crisp alabaster `#f0f6fc`, GitHub blue `#58a6ff` / `#1f6feb`, and emerald `#3fb950` / `#238636`).

## Evidence on Hand

- `src/data/portfolioData.ts`: Verified bio, 4 research interest areas, 6 featured GitHub repositories with real stacks/metrics, 4 expandable skill domains, 2 academic degrees, and 4 contact channels.
- `public/assets/avatar.jpg`: User-provided GitHub profile avatar image.
- Formspree endpoint `https://formspree.io/f/xaewgppg` wired in `ContactSection.tsx`.

## Product Principles

- Authenticity over ornament: every badge, metric, status indicator, and repository card reflects real research data without invented claims.
- Scannable engineering hierarchy: preserve clean GitHub repository/profile information architecture across desktop and mobile.
- Frictionless exploration: support instant topic filtering, expandable technical details, keyboard terminal access (`~`), and direct messaging.
