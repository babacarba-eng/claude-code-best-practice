# Scaffolding Video Projects with Claude Code

A workflow tip for using Claude Code alongside project scaffolding CLIs, using [Remotion](https://remotion.dev)'s `create-video` as the example.

<table width="100%">
<tr>
<td><a href="../">← Back to Claude Code Best Practice</a></td>
<td align="right"><img src="../!/claude-jumping.svg" alt="Claude" width="60" /></td>
</tr>
</table>

---

## Scaffold First, Then Hand Off to Claude

```bash
npx create-video@latest
```

This scaffolds a new [Remotion](https://remotion.dev) project — a React-based framework for programmatically generating video. Rather than asking Claude Code to hand-write a video pipeline from scratch, scaffold the project first with its official CLI, then let Claude Code work inside the generated structure.

- The generated project already wires up bundling, a preview server, and rendering — Claude Code doesn't need to reinvent that, it just edits `src/` compositions
- Running the scaffold **outside** an existing repo (its own directory) keeps the new project's dependencies and config isolated, instead of merging an unrelated npm project into a Claude Code config repo
- Once scaffolded, ask Claude Code to open the project directory as its working directory and iterate on compositions — this mirrors the general pattern of using `npx <tool>@latest` to bootstrap, then Claude Code for the editing loop

## Why Not Ask Claude to Scaffold Manually

- Official scaffolding CLIs pin known-good dependency versions and config — reproducing that from a prompt risks drift or missing peer dependencies
- It's faster: one `npx` command versus multiple file-generation turns
- It matches the general best practice of [keeping PRs small and focused](claude-boris-2-tips-25-mar-26.md) — the scaffold is a clean, reviewable starting commit before any custom Claude Code changes land on top

---

## Sources

- [Remotion — create-video](https://remotion.dev)
