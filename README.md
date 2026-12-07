# madtsuki

Shared specs for madtsuki projects.

## madtsuki.json

Every madtsuki project keeps a `madtsuki.json` at its repository root. The [madtsuki website](https://madtsuki.com) reads it to render the project's card and page.

- Schemas: [`schema/v1/madtsuki.schema.json`](schema/v1/madtsuki.schema.json) for `madtsuki.json`, [`schema/v1/madtsuki.translation.schema.json`](schema/v1/madtsuki.translation.schema.json) for translations (JSON Schema 2020-12)
- Examples: [`examples/lanternfall`](examples/lanternfall) (one language), [`examples/moonlit-demo`](examples/moonlit-demo) (translations and light/dark assets)

Point your file at the schema for editor completion and checks:

```json
{
  "$schema": "https://raw.githubusercontent.com/madtsuki/madtsuki/main/schema/v1/madtsuki.schema.json",
  "schemaVersion": 1,
  "slug": "my-game",
  "title": "My Game",
  "tagline": "One line for cards and link previews.",
  "type": "game",
  "status": "prototype",
  "links": [{ "kind": "play", "url": "https://my-game.madtsuki.com" }]
}
```

### Translations

`madtsuki.json` is written in its `defaultLocale` (default `en`). Each translation is its own file in a `.madtsuki/` folder at the repo root, named by [BCP 47](https://www.rfc-editor.org/info/bcp47) locale:

```
madtsuki.json                   ← defaultLocale
.madtsuki/madtsuki.ja.json
.madtsuki/madtsuki.pt-BR.json
```

A translation sets any of `title`, `tagline` and `description`; the rest comes from `madtsuki.json`:

```json
{
  "$schema": "https://raw.githubusercontent.com/madtsuki/madtsuki/main/schema/v1/madtsuki.translation.schema.json",
  "schemaVersion": 1,
  "title": "ムーンリット・デモ",
  "tagline": "小さなゲーム。"
}
```

Readers look for the requested locale (`pt-BR`), then its bare language (`pt`), then use `madtsuki.json` as is. Nothing else is translated: alt text, link labels, video titles and media stay as written in `madtsuki.json`.

### Light and dark

Any image `src`, video `poster` or color is either one value or one per color scheme:

```json
"logos": { "icon": { "src": { "light": "https://cdn.example.com/icon-ink.svg", "dark": "https://cdn.example.com/icon-glow.svg" }, "alt": "Moonlit" } },
"colors": { "primary": "#7a5cff", "background": { "light": "#fdfbf5", "dark": "#07101e" } }
```

A themed object needs both `light` and `dark`; use a single value when they're the same.

### Fields

| Field | Required | What it is |
| --- | --- | --- |
| `schemaVersion` | yes | `1`. |
| `slug` | yes | Lowercase, dashes; unique across madtsuki. Used in website URLs. |
| `title` | yes | Display name (≤80 chars). Translatable. |
| `tagline` | yes | One line, plain text (≤140 chars). Translatable. |
| `type` | yes | `game`, `tool`, `library`, `website`, `other`. |
| `status` | yes | `concept`, `prototype`, `alpha`, `beta`, `released`, `archived`. |
| `defaultLocale` | | Language of this file's text. Default `en`. |
| `description` | | Markdown for the project page. Translatable. |
| `featured`, `releasedAt` | | Home-page feature flag; first release date. |
| `tags`, `genres` | | Lowercase dashed ids (not localized). |
| `platforms`, `controls`, `players` | | Where it runs, inputs, player counts and modes. |
| `languages` | | Languages the project itself is available in. |
| `license` | | SPDX expression. |
| `links` | | `{ kind, url, label? }` in display order. Kinds: `play`, `homepage`, `source`, `docs`, `changelog`, `issues`, `download` (labelled by the site), and `store`, `community`, `social`, `press`, `video`, `article`, `other` (need a `label`). The repo is implied. |
| `logos` | | `icon`, `mark`, `wordmark`, `lockup` images. |
| `images` | | `{ kind, src, alt, width?, height? }`; kinds: `cover`, `banner`, `key-art`, `screenshot`, `og`, `gif`, `concept-art`, `other`. |
| `videos` | | `{ kind, title, src \| url, poster?, durationSec? }`. |
| `colors` | | `primary`, `accent`, `background`, `foreground`: hex, themed. |
| `credits` | | `{ name, roles?, github?, url? }`: the team, contributors, and third-party assets used. Shown as credits, not authorship. |

### Asset paths

`src` and `poster` values are usually absolute `https://` URLs (a CDN, a bucket, a release asset). Set `width` and `height` on external images so the site can lay them out before they load. A path relative to the repository root (`assets/og.png`; no leading `/`, no `..`) also works: the website resolves it against the repository's default branch, so the file must be committed.

## Validate

```sh
npm install
npm run validate                          # every example project
node scripts/validate.mjs ../my-game      # a project: madtsuki.json and .madtsuki/*.json
```
