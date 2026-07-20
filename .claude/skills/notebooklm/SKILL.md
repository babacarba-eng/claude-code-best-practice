---
name: notebooklm
description: Use when the user wants to interact with Google NotebookLM — create notebooks, add sources (URLs, PDFs, YouTube), generate podcasts/videos/quizzes/flashcards/slide decks, chat with sources, or download artifacts. Triggers on explicit /notebooklm or intent like "create a podcast about X", "generate a quiz from these documents", "add this PDF to NotebookLM".
argument-hint: "[action] [options]"
allowed-tools: Bash
---

# NotebookLM Automation Skill — Complete Reference

This skill provides programmatic access to Google NotebookLM through a Python CLI, enabling notebook creation, source management, content generation, and artifact downloads.

## Core Capabilities

**Notebook Management:** Create, list, and delete notebooks with full programmatic control.

**Source Handling:** Add URLs, YouTube videos, PDFs, audio, video, images, Google Docs, and text files. Sources support labeling and web research integration.

**Content Generation:** Produce podcasts, videos, slide decks, infographics, reports, quizzes, flashcards, mind maps, and data tables—formats unavailable in the standard web interface.

**Advanced Features:** The CLI exposes capabilities beyond the web UI, including batch downloads, PPTX exports, individual slide revision, quiz/flashcard JSON export, and programmatic sharing.

**Chat & Analysis:** Query notebooks with source-specific filtering, save conversations as notes, and retrieve indexed fulltext content.

## Installation & Authentication

Install via PyPI with browser support mandatory:
```
pip install "notebooklm-py[browser]"
```

For Python 3.13+, the optional cookies extra (rookiepy) may fail; the installer skips it deliberately to surface genuine errors.

**Authenticate immediately:**
```
notebooklm login          # Opens browser for Google OAuth
notebooklm auth check --test --json  # Validate with network test
```

The `--test` flag is critical—bare `--json` only proves file parsing, not live authentication.

## Multi-Account & Parallel Workflows

**Named profiles:** Create isolated contexts per account or agent:
```
notebooklm profile create work
notebooklm -p work login
```

**Environment variables for CI/CD:**
- `NOTEBOOKLM_HOME` — Custom config directory
- `NOTEBOOKLM_PROFILE` — Active profile name
- `NOTEBOOKLM_AUTH_JSON` — Inline auth (no file writes)

**Parallel safety:** Use explicit notebook IDs (`-n/--notebook`) instead of relying on `notebooklm use` to avoid context conflicts across concurrent agents.

## Headless & Sandboxed Environments

Claude Cowork and similar sandboxes cannot run interactive `login`. Instead:

1. Generate `storage_state.json` on a host machine with `notebooklm login`
2. Pass it to the sandbox:
   ```
   notebooklm --storage /path/to/storage_state.json list
   # OR
   export NOTEBOOKLM_AUTH_JSON="$(cat storage_state.json)"
   ```
3. No `[browser]` extra needed in sandboxes—reuse saved credentials

⚠️ **Treat `storage_state.json` as bearer credentials** — keep permissions `0600`, store in secrets, never log it.

## Quick Command Reference

| Task | Command |
|------|---------|
| Create notebook | `notebooklm create "Title"` |
| List notebooks | `notebooklm list --json` |
| Add source | `notebooklm source add "https://..." \| ./file.pdf` |
| List sources | `notebooklm source list --json` |
| Chat | `notebooklm ask "question"` |
| Generate podcast | `notebooklm generate audio "instructions"` |
| Generate video | `notebooklm generate video "instructions"` |
| Generate report | `notebooklm generate report --format study-guide` |
| Generate quiz | `notebooklm generate quiz --difficulty hard` |
| Wait for artifact | `notebooklm artifact wait <id> --timeout 1200` |
| Download audio | `notebooklm download audio ./podcast.mp3` |
| Download slide deck (PPTX) | `notebooklm download slide-deck ./slides.pptx --format pptx` |
| Web research (deep) | `notebooklm source add-research "query" --mode deep` |
| Refresh auth | `notebooklm auth refresh --quiet` |

## Generation Options

**Podcasts:** Format options include `deep-dive`, `brief`, `critique`, `debate`. Length variants: `short`, `default`, `long`.

**Videos:** Styles span `auto`, `sketch-note`, `professional`, `anime`, `kawaii`, and others. Cinematic video via `--format cinematic` uses Veo 3 (30–40 min, requires Google AI Ultra subscription).

**Slide Decks:** Export as PDF (default) or editable PPTX. Prompt-based orientation hints enable portrait layouts.

**Reports:** Templates include `briefing-doc`, `study-guide`, `blog-post`, `custom`. Use `--append` to extend built-in formats without losing type.

**Mind Maps:** Two kinds—`interactive` (polled artifact) or `note-backed` (synchronous JSON export).

**Quizzes & Flashcards:** Difficulty and quantity options; export as JSON, Markdown, or HTML (unavailable in web UI).

## Processing Times & Timeouts

Long operations vary significantly:

| Operation | Typical Duration | Recommended Timeout |
|-----------|------------------|---------------------|
| Source processing | 30s–10 min | 600s |
| Deep web research | 15–30+ min | 1800s |
| Audio generation | 10–20 min | 1200s |
| Video generation | 15–45 min | 2700s |
| Quiz/flashcard | 5–15 min | 900s |

**Subagent pattern:** For long operations, spawn a background agent with `artifact wait`, avoiding main-conversation blocking.

## Autonomy & Confirmation

**Automatic (no confirmation):**
- Read operations: `list`, `status`, `auth check`, `ask` queries
- Artifact waits in subagent context
- Profile switching and creation

**Requires confirmation:**
- Destructive: `delete`, `clear`, `logout`
- Long-running: `generate`, `artifact wait` (main conversation), `source wait` (main)
- Download & file writes
- Pass `--yes` / `-y` to skip prompts non-interactively

## JSON Output Schemas

**Notebook creation:**
```json
{"notebook": {"id": "abc123...", "title": "Research"}}
```
Parse ID: `jq -r .notebook.id`

**Source addition:**
```json
{"source": {"id": "def456...", "title": "Example", "type": "web_page"}}
```
No status field on add—use `source list --json` to check processing.

**Generation:**
```json
{"task_id": "xyz789...", "status": "pending"}
```
With `--wait`, completed includes a `url` field.

**Chat with citations:**
```json
{"answer": "...", "references": [{"source_id": "...", "citation_number": 1, "cited_text": "..."}]}
```

## Error Handling

| Error | Action |
|-------|--------|
| Auth/cookie expired | `notebooklm login` or `notebooklm auth refresh` |
| No notebook context | Use `-n <id>` flag or `notebooklm use <id>` |
| Rate limit (GENERATION_FAILED) | Wait 5–10 min, retry |
| Timeout on wait commands | Extend timeout or check status manually |

Exit codes: `0` = success, `1` = error, `2` = timeout.

## Language Configuration

Language is a **global** account setting affecting all notebooks:

```bash
notebooklm language list        # Show 80+ supported languages
notebooklm language get         # Current setting
notebooklm language set zh_Hans # Simplified Chinese
notebooklm generate audio --language ja  # Override per command
```

## Subagent Workflows

**For long operations, use background agents:**

*Podcast generation with auto-download:*
```
Generate audio → parse task_id → spawn Task() with:
  notebooklm artifact wait {task_id} --timeout 1200
  notebooklm download audio ./podcast.mp3
```

*Deep research with source import:*
```
source add-research --mode deep --no-wait → spawn Task() with:
  notebooklm research wait --import-all --timeout 1800
```

Main conversation continues; agent completes asynchronously.

## Common Limitations

**Rate limiting affects:** Audio, video, quiz, flashcard, infographic, and slide generation. Google's API enforces quotas; failures are expected. Retry after 5–10 minutes or use the web UI as fallback.

**Reliable operations:** Notebooks, sources, chat, mind maps, reports, and data tables.

**Processing unpredictability:** Source indexing ranges 30 seconds to 10 minutes; deep research spans 15–30+ minutes depending on scope and load.

## Known Capabilities Beyond Web UI

- Batch downloads (`download <type> --all`)
- Quiz/flashcard JSON and Markdown export
- Mind map hierarchical JSON extraction
- Slide deck PPTX export (web UI offers PDF only)
- Individual slide revision with natural language
- Source fulltext retrieval (indexed content)
- Chat-to-note conversion
- Programmatic sharing management

---

**Activation:** Explicit `/notebooklm` or intent detection (e.g., "create a podcast about X", "generate a quiz from these documents").
