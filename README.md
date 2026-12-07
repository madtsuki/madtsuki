# madtsuki

Shared specs for madtsuki projects.

## madtsuki.json

Every madtsuki project keeps a `madtsuki.json` at its repository root. The [madtsuki website](https://madtsuki.com) reads it to render the project's page and listing: title, tagline, description, tags, logos, images, videos, links and colors.

- Schema: [`schema/madtsuki.schema.json`](schema/madtsuki.schema.json) (JSON Schema 2020-12)
- Example: [`examples/lanternfall.json`](examples/lanternfall.json)

Point your file at the schema for editor completion and checks:

```json
{
  "$schema": "https://raw.githubusercontent.com/madtsuki/madtsuki/main/schema/madtsuki.schema.json",
  "schemaVersion": 1,
  "slug": "my-game",
  "title": "My Game",
  "tagline": "One line for cards and link previews.",
  "type": "game",
  "status": "prototype"
}
```

### Fields

| Field | Required | What it is |
| --- | --- | --- |
| `schemaVersion` | yes | Always `1` for now. |
| `slug` | yes | Lowercase, dashes; unique across madtsuki. Used in website URLs. |
| `title` | yes | Display name. |
| `tagline` | yes | One line, plain text, ≤140 chars. |
| `type` | yes | `game`, `tool`, `library`, `website`, `other`. |
| `status` | yes | `concept`, `prototype`, `alpha`, `beta`, `released`, `archived`. |
| `description` | | Markdown for the project page. |
| `featured`, `releasedAt` | | Home-page feature flag; first release date. |
| `tags`, `genres` | | Lowercase dashed strings. |
| `platforms`, `controls`, `players` | | Where it runs, inputs, player counts and modes. |
| `license` | | SPDX expression. |
| `urls` | | `homepage`, `play`, `repository`, `docs`, `changelog`, `issues`, `download`. |
| `links` | | Any other `{ label, url, kind }`: stores, socials, press. |
| `logos` | | `icon`, `mark`, `wordmark`, `lockup` images. |
| `images` | | `{ kind, src, alt, width, height }`; kinds: `cover`, `banner`, `key-art`, `screenshot`, `og`, `gif`, `concept-art`, `other`. |
| `videos` | | `{ kind, title, src \| url, poster, durationSec }`. |
| `colors` | | `primary`, `accent`, `background`, `foreground` as hex, plus `light` / `dark` overrides. |
| `defaultLocale` | | BCP 47 language of the file's text. Defaults to `en`. |
| `translations` | | Per-locale overrides; see below. |
| `credits` | | `{ name, roles, github, url }`. |

### Light and dark mode

Any image (logos, `images`) can carry `srcLight` and `srcDark` next to `src`: the site shows the one for its current color scheme and falls back to `src`. `colors.light` and `colors.dark` override the top-level colors per scheme.

```json
"logos": { "icon": { "src": "assets/icon.svg", "srcLight": "assets/icon-ink.svg", "alt": "My Game" } },
"colors": { "primary": "#7a5cff", "light": { "background": "#ffffff" }, "dark": { "background": "#07101e" } }
```

### Translations

Write the file in `defaultLocale`, then add `translations` keyed by BCP 47 locale. A translation may set `title`, `tagline`, `description`, `tags`, `urls`, `links`, `logos`, `images` and `videos`; each one replaces the top-level field for that locale (arrays are replaced whole), and anything left out falls back to the default.

```json
"defaultLocale": "en",
"translations": {
  "ja": { "title": "マイゲーム", "tagline": "…", "images": [{ "kind": "og", "src": "assets/og-ja.png", "alt": "…" }] },
  "pt-BR": { "tagline": "…" }
}
```

Full example: [`examples/translations-and-themes.json`](examples/translations-and-themes.json).

### Asset paths

`src`, `srcLight`, `srcDark` and `poster` take either an absolute `https://` URL or a path relative to the repository root (`assets/og.png`; no leading `/`, no `..`). The website resolves relative paths against the repository's default branch. Files must be committed: gitignored files (large videos, say) need a hosted URL instead.

## Validate

```sh
npm install
npm run validate                                            # the examples
node scripts/validate.mjs schema/madtsuki.schema.json ../my-game/madtsuki.json
```
