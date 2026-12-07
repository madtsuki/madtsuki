# madtsuki

Shared specs for madtsuki projects.

## madtsuki.json

Every madtsuki project keeps a `madtsuki.json` at its repository root. The [madtsuki website](https://madtsuki.com) reads it to render the project's card and page.

- Schema: [`schema/v1/madtsuki.schema.json`](schema/v1/madtsuki.schema.json) (JSON Schema 2020-12)
- Examples: [`examples/lanternfall.json`](examples/lanternfall.json) (one language, one theme), [`examples/translations-and-themes.json`](examples/translations-and-themes.json) (everything localized and themed)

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

### Two patterns

**Localized text.** Any text field (`title`, `tagline`, `description`, alt text, video titles, link labels, credit roles) is either a plain string in `defaultLocale` or a map of locale to string:

```json
"defaultLocale": "en",
"title": "Moonlit",
"tagline": { "en": "A tiny game.", "ja": "小さなゲーム。", "pt-BR": "Um jogo pequeno." }
```

Readers pick the requested locale, then its bare language (`pt` for `pt-BR`), then `defaultLocale`. Include `defaultLocale` in every map. Locales are [BCP 47](https://www.rfc-editor.org/info/bcp47) tags.

Images, videos and links that only make sense in one language take `locale`. Untagged items show in every locale; tagged ones show only in the locale that best matches the reader (same fallback as text, over the tagged locales and `defaultLocale`). To *swap* a version rather than add one, tag both: an English trailer with `"locale": "en"` and a Japanese one with `"locale": "ja"` give English and Portuguese readers the first and Japanese readers the second.

**Themed values.** Any image `src`, video `poster` or color is either one value or one per color scheme:

```json
"logos": { "icon": { "src": { "light": "assets/icon-ink.svg", "dark": "assets/icon-glow.svg" }, "alt": "Moonlit" } },
"colors": { "primary": "#7a5cff", "background": { "light": "#fdfbf5", "dark": "#07101e" } }
```

A themed object needs both `light` and `dark`; use a single value when they're the same.

### Fields

| Field | Required | What it is |
| --- | --- | --- |
| `schemaVersion` | yes | `1`. |
| `slug` | yes | Lowercase, dashes; unique across madtsuki. Used in website URLs. |
| `title` | yes | Display name (localized, ≤80 chars). |
| `tagline` | yes | One line, plain text (localized, ≤140 chars). |
| `type` | yes | `game`, `tool`, `library`, `website`, `other`. |
| `status` | yes | `concept`, `prototype`, `alpha`, `beta`, `released`, `archived`. |
| `defaultLocale` | | Language of plain strings and the fallback for maps. Default `en`. |
| `description` | | Markdown for the project page (localized). |
| `featured`, `releasedAt` | | Home-page feature flag; first release date. |
| `tags`, `genres` | | Lowercase dashed ids (not localized). |
| `platforms`, `controls`, `players` | | Where it runs, inputs, player counts and modes. |
| `languages` | | Languages the project itself is available in. |
| `license` | | SPDX expression. |
| `links` | | `{ kind, url, label?, locale? }` in display order. Kinds: `play`, `homepage`, `source`, `docs`, `changelog`, `issues`, `download` (labelled by the site), and `store`, `community`, `social`, `press`, `video`, `article`, `other` (need a `label`). The repo is implied. |
| `logos` | | `icon`, `mark`, `wordmark`, `lockup` images. |
| `images` | | `{ kind, src, alt, width?, height?, locale? }`; kinds: `cover`, `banner`, `key-art`, `screenshot`, `og`, `gif`, `concept-art`, `other`. |
| `videos` | | `{ kind, title, src \| url, poster?, durationSec?, locale? }`. |
| `colors` | | `primary`, `accent`, `background`, `foreground`: hex, themed. |
| `credits` | | `{ name, roles?, github?, url? }`. |

### Asset paths

`src` and `poster` values take an absolute `https://` URL or a path relative to the repository root (`assets/og.png`; no leading `/`, no `..`). The website resolves relative paths against the repository's default branch, so files must be committed: gitignored files (large videos, say) need a hosted URL instead.

## Validate

```sh
npm install
npm run validate                                                   # the examples
node scripts/validate.mjs schema/v1/madtsuki.schema.json ../my-game/madtsuki.json
```
