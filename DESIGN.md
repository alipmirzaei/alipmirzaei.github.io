# Design System

## Visual World

**GitHub Primer Dark · Midnight Slate** — anchored to Ali Mirzaei's GitHub profile portrait (`public/assets/avatar.jpg`) and authentic GitHub workspace UI (`#0d1117` canvas, `#161b22` cards, `#30363d` hairline borders, `#58a6ff` links/accents, `#238636` primary actions) with a subtle slate-navy atmospheric wash (`rgba(36, 53, 88, 0.34)`).

## Color Tokens

- **Canvas (`--color-gh-canvas`)**: `#0d1117`
- **Global Nav / Inset (`--color-gh-inset`)**: `#010409`
- **Surface (`--color-gh-surface`)**: `#161b22`
- **Elevated Surface (`--color-gh-elevated`)**: `#1c2128`
- **Controls (`--color-gh-control`)**: `#21262d`
- **Borders (`--color-gh-border`)**: `#30363d` (subtle dividers `#21262d`)
- **Primary Ink (`--color-gh-text`)**: `#f0f6fc`
- **Secondary Ink (`--color-gh-muted`)**: `#9198a1`
- **Link & Focus Accent (`--color-gh-blue`)**: `#58a6ff` / `#1f6feb`
- **Verified / Primary CTA (`--color-gh-green`)**: `#3fb950` / `#238636` (hover `#2ea043`)
- **Error State (`--color-gh-red`)**: `#f85149`

## Typography

- **UI & Prose (`--font-sans`)**: `-apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", "Noto Sans", Helvetica, Arial, sans-serif`
- **Code, Slugs, Tags & CLI (`--font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

## Layout & Component Grammar

- **Single-Column Container**: `max-w-[1280px]`, horizontal padding `px-4 sm:px-6 lg:px-8`.
- **Sticky Global Header**: `64px` height, avatar + `alipmirzaei / portfolio` breadcrumb, underline navigation tabs with count badges, audio FX toggle (`aria-pressed`), terminal trigger (`~`), and green `Contact` CTA.
- **Hero / README Card**: Unified profile header (circular avatar with active indicator, role, SBU/FUM metadata) over an embedded `alipmirzaei / README.md` overview panel.
- **Core Stack Explorer**: Repository file-tree rows that expand into 2-column competency grids with benchmark bars.
- **Research & Pinned Repositories**: 4-column research interest cards + `<search>` topic filter bar + GitHub Pinned Repository cards featuring `Public` badges, benchmark metrics, topic pills, and language color dots.
- **Academic Releases**: Release-style timeline cards (`SBU_M.SC`, `FUM_B.SC`) with `In Progress` / `Completed` status badges.
- **Direct Contact & Terminal**: Channel grid + Formspree Issue-composer form (`:user-invalid`, `role="status"`), plus native `<dialog>` CLI modal (`showModal()`, `::backdrop`, `overscroll-behavior: contain`).
