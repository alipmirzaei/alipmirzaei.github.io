# Design System

## Visual World

**GitHub Primer · Midnight Slate (Dark & Light)** — anchored to Ali Mirzaei's GitHub profile portrait (`public/assets/avatar.jpg`) and authentic GitHub workspace UI (`light-dark()` Primer tokens synced via `<meta name="color-scheme">` and CSS `:has(> head > meta[name="color-scheme"])`). Defaults to Midnight Slate Dark (`#0d1117` canvas, `#161b22` cards, `#30363d` hairline borders, `#58a6ff` links/accents, `#238636` primary actions, subtle navy-slate wash `rgba(36, 53, 88, 0.34)`), with an instant header toggle to GitHub Primer Light (`#ffffff` / `#f6f8fa` / `#0969da` / `#1f883d`).

## Typography

- **UI & Prose (`--font-sans`)**: `-apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", "Noto Sans", Helvetica, Arial, sans-serif`
- **Code, Slugs, Tags & Logs (`--font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

## Layout & Component Grammar

- **Single-Column Container**: `w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8`.
- **Sticky Global Header**: `64px` height, avatar + `alipmirzaei / portfolio` breadcrumb, underline navigation tabs with count badges, GitHub-style `Type / to search` Command Palette trigger, Dark/Light theme toggle, Workspace Sound FX toggle (`aria-pressed`), and primary `Contact` CTA.
- **Hero / README Card**: Profile header (circular avatar with active indicator, quick-copy email button, SBU/FUM metadata) over an embedded `alipmirzaei / README.md` overview panel and a live domain breakdown bar computed from `FEATURED_REPOSITORIES`.
- **Core Stack Explorer**: Repository file-tree rows that expand into 2-column competency grids with benchmark bars.
- **Research & Pinned Repositories**: 4-column research interest cards + `<search>` topic filter bar + GitHub Pinned Repository cards featuring `Public` badges, benchmark metrics, topic pills, language color dots, and a `Specs` trigger opening `RepoInspectorModal` (`<dialog>`).
- **Academic Milestone Timeline**: Vertical commit-spine timeline (`SBU_M.SC`, `FUM_B.SC`) with `In Progress` / `Completed` status badges.
- **Direct Contact & Command Palette**: Channel grid + Formspree Issue-composer form (`:user-invalid`, `role="status"`), plus native `<dialog>` Command Palette (`/` or `Ctrl/Cmd+K`) and Repository Inspector modals (`showModal()`, `::backdrop`, `overscroll-behavior: contain`).
