<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The site's visual system (identity palette tokens, type, textures, motion classes) lives in `src/styles.css`, scoped under the `.ar` wrapper class; build new sections from those tokens and classes rather than one-off styles, so the art direction stays cohesive.
- Scroll motion runs through `useSiteMotion` in `src/components/portfolio/Motion.tsx` (`data-rv` reveals, `data-p` scroll progress exposed as the `--p` CSS variable); add motion with those hooks instead of a new animation library, and keep it disabled under `prefers-reduced-motion`.
- Images live as files in the repository under `src/assets/`, imported and exported through `src/assets/media.ts`; add new media there as web-optimised files, not as Lovable CDN pointers, because the owner wants the media versioned on GitHub.
- The contact form posts from the browser to Web3Forms (kept from the original site) with its public browser key; keep that provider unless the user asks to change it.
- Keep detailed product and engineering stories, including Formula Student, on `/projects`; the home page prioritizes personal information and links to work, so visitors can find Artur's information without traversing project spreads.
