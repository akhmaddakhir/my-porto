<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Project Rules: my-porto

## 1. Design System & Tokens (Mandatory)

- **Always use existing semantic tokens** from `src/app/globals.css` (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `text-ink`, `text-ink-muted`, `text-ink-subtle`, `border-hairline`, `text-accent`, `bg-accent-soft`). Never hardcode raw hex colors or generic Tailwind slate/purple gradients.
- **Fonts:** Use `next/font` (`Geist` & `Geist_Mono` already configured in `src/app/layout.tsx`). Never add external Google Fonts `<link>` tags.
- **Icons:** Use `@phosphor-icons/react` for UI icons. Never use Unicode emojis as UI icons.

## 2. Layout & Anti-Slop Rules

- **No Navbar:** Keep the main page single-page and navbar-free. Provide lightweight anchor links (`Work`, `Contact`) directly inside the Hero text block if needed.
- **Never use monotonous uniform card grids** (`grid-cols-3` of identical cards) for projects. Follow the 3-pattern rhythm:
  1. Featured split (full-width 60:40).
  2. Asymmetric staggered pair (`7:5` columns on `md+` with subtle vertical offset, clean single-column on mobile).
  3. Minimalist editorial index rows for additional projects.
- **No skill progress bars** or bloated tag clouds in the About section.
- **Reuse existing SVG assets** in `src/components/` (`HeroIllustration`, `AboutIllustration`, `ProjectPreviewIllustrations`, `SketchAccents`) before creating new illustrations.

## 3. Performance & Mobile Motion

- Keep animations GPU-only (`transform`, `opacity`, SVG `stroke-dashoffset`).
- Respect `prefers-reduced-motion`.
- Disable pointer-tracking / hover-only previews on touch devices (`pointer: coarse`); use tap-to-expand instead.
- Never use `h-screen` for full-height sections; use `min-h-[100dvh]`.
- Isolate interactive/animated client components with `"use client"` at the leaf level; keep page layouts as Server Components where possible.

## 4. Engineering Discipline

- Check `package.json` before importing any third-party package (e.g., install `motion` or `@phosphor-icons/react` explicitly before using them).
- Follow strict scope: implement only what the user explicitly requests without unrequested popups, modals, or placeholder actions.
