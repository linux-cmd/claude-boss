![CLAUDE BOSS](docs/brand-banner.svg)

# CLAUDE BOSS

A portable CLI for choosing Claude Code defaults and loading task-specific guidance. Requires Node.js 20+ and the native Claude Code CLI on PATH for the launcher.

[Website](https://claude-boss.vercel.app/) · [Releases](https://github.com/linux-cmd/claude-boss/releases) · [Codex guide](CODEX.md)

## Free CLAUDE BOSS Workflow skill

The [free, portable CLAUDE BOSS Workflow skill](agensi/claude-boss-workflow/SKILL.md) is available to read and use from this repository. It provides model-profile recommendations, focused skill/tool selection and evidence-based verification guidance. It is **instruction-only**; the CLI is a separate optional installation.

**Marketplace:** See the [Agensi listing](https://agensi.io/skills/claude-boss-workflow) for current availability. The [GitHub skill package](agensi/claude-boss-workflow/SKILL.md) is free and instruction-only.

Try the [v1.0 release](https://github.com/linux-cmd/claude-boss/releases/tag/v1.0.0) and share feedback in the [launch discussion](https://github.com/linux-cmd/claude-boss/discussions/11).

> Usage savings are not guaranteed. Use the comparison commands below to measure observed tokens on equivalent tasks; they do not measure subscription quota.

## Install on Windows or Linux

Read the setup and restore steps below before applying a profile. The free Workflow skill does not require this install.

```sh
node --version
claude --version
npm install -g https://github.com/linux-cmd/claude-boss/releases/download/v1.0.0/claude-boss-1.0.0.tgz
claude-boss status
```

### Try it before changing your defaults

`claude-boss run balanced` launches Claude Code with session-only model and effort flags. It can use Claude usage normally once you work in that session. If you enabled optional plugin staging, leave it disabled for a first trial or run without a prompt argument.

### Apply a profile with a backup

1. Close Claude Code. Confirm the config directory is `CLAUDE_CONFIG_DIR` if set, or `.claude` in your home folder otherwise.
2. Keep a private backup of the existing `settings.json` and `CLAUDE.md` if present. Never commit or share a backup. If `claude-boss-router` already exists under `skills`, do not overwrite it.
3. Run `claude-boss setup balanced` and `claude-boss status`, then restart Claude Code. BOSS sets model/effort defaults and adds a local routing skill, hook, and instruction block. Project or managed policy may override the defaults.

Economy is for routine work, Balanced for most tasks, and Quality for harder problems. CLAUDE BOSS does not change your subscription or account.

### Undo the managed changes

Close Claude Code, run `claude-boss restore`, and check `claude-boss status` before reopening. Restore removes its managed hook and router, and reverts model/effort only if they still match BOSS's last applied values. It is not a full config rollback: it leaves the runtime folder and does not uninstall plugins. Check the setup guide if you need to recover from a partial setup or remove the optional CLI.

## Optimize with Codex

Open Codex on the same machine and say **“Optimize Claude Code with Claude BOSS”**, with the repository or [Codex guide](CODEX.md) in context.

The original personal setup was not tracked in Git. Public development history begins with the portable CLI.

## Automatic routing

After setup and restart, type a normal prompt. The local hook ranks relevant installed skill candidates. Run claude-boss audit to inspect its local inventory and claude-boss route "redesign the dashboard" to preview a decision. Claude decides whether to invoke a suggested skill and should report actual use. The inventory represents local configuration, which may differ from availability under managed policy.

See NEXT_VERSION_PLAN.md for planned marketplace staging, verified usage reporting and benchmarking.

## Credits

**Built by Abhijay Panwar.** CLAUDE BOSS is an independent project and is not affiliated with Anthropic.

## Watch a build from a second terminal

Run claude-boss sessions to find a transcript, then:

    claude-boss progress "path/to/session.jsonl" --watch --plan BUILD_PLAN.md

Ask Claude for a Markdown checklist in the regular planning turn. For a Jarvis project, include architecture, a visual mockup, the core interaction, integrations, and end-to-end verification. Have Claude check each item after verifying it and record short decision notes and blockers in the plan. Open the local UI preview as soon as one exists.

The monitor makes no model calls. It reports observed tool results, returned skill calls, token counters and checked milestones. It counts main-session assistant messages with usage across the full transcript, skipping individual records larger than 16 MiB and flags partial reads. Milestone percentage counts checklist items. Pro credits, total projected cost, and ETA are unavailable.


## Terminal dashboard

Run `claude-boss watch` from the same project in a separate pane. Use `[` and `]` to switch sessions and `q` to quit. It reads BUILD_PLAN.md if present. Use `--plan` for another checklist, `--session` to pin a transcript and `--once` for a snapshot. Session matching uses the local Claude project directory naming convention.


## Workspace evidence and plugin staging

Run watch from the same Claude project to see up to eight Git working-tree changes. Add a BOSS_STATUS.md file in that directory. Lines prefixed with Decision:, Blocker:, Check:, and Preview: appear on the dashboard. Preview accepts localhost HTTP(S) links. Notes are reported as written. Watch does not check the server or generate notes itself.

Optionally create claude-boss-policy.json in the Claude config directory:

```json
{"autoStage":true,"plugins":[{"intent":"billing","id":"revenuecat@RevenueCat"}]}
```

Supported intents are design, verification, billing, deployment, and database. Add only publisher and marketplace IDs you trust. The marketplace must already exist in Claude Code. With the policy enabled, claude-boss run balanced "Inspect my RevenueCat subscription setup" attempts to install up to two matches at local scope before starting Claude. It skips IDs already in the install registry and honors Claude's native installation and authentication gates. For a running session the hook continues to route already installed skills. Use Claude's plugin manager to disable or remove a staged plugin. The setup restore command manages BOSS settings and hooks only.

## Measure token usage

Run comparable tasks in clean sessions with the same model, effort and test conditions, first without BOSS and then with it. Verify both results against the same acceptance checks. Repeat cold and warm runs several times. Compare each pair with claude-boss compare baseline.jsonl candidate.jsonl. It reports raw token deltas by counter. Evaluate quality and variance before drawing a conclusion. Pro subscription quota, projected credits and ETA are unavailable.

For automatic rotation, set `"rotateOwned": true` in the policy. At launch, BOSS can re-enable its own matching local plugins and disable its own unrelated local plugins. Leave rotation off if you also run Claude directly in the same project. BOSS serializes its own managed launches, and cannot detect unrelated native sessions. If a process is killed and a lock remains, remove the ownership lock only after confirming no managed launch is active. Watch identifies MCP servers from returned calls.

## Preview and repair plugin changes

Run `claude-boss plugin-plan "Redesign the dashboard"` for the selected IDs, local inventory, and proposed actions without mutating state. Add IDs to `pinnedPlugins` in the policy to exempt them from automatic disabling. BOSS journals each action before invoking Claude and checks native registry and local settings afterward. If interrupted, run `claude-boss plugin-repair` from the affected worktree. It reports the observed state and clears the journal without inferring ownership or rolling back changes. If a stale ownership lock remains, confirm the launcher has exited before removing it. Local configuration does not establish that a running session loaded a plugin.


## Browse and explain routing

Use claude-boss catalog design to list curated upstream references and locally configured matches. Use claude-boss explain "Plan only: redesign the dashboard and do not deploy" to see selected and deferred phases. Run setup again to refresh the routing hook.

Catalog matches are advisory. In an open Claude session follow Claude's documented plugin reload flow when it reports pending changes. Forcing reload can incur an uncached request.


## Local browser dashboard

Run claude-boss dashboard from the same project directory as Claude Code and open the printed local URL. It shows matching sessions, checklist progress, tool outcomes, token counters, Git working-tree changes and reported workspace notes. It listens on 127.0.0.1 only, uses a private URL, and sends no model requests. Keep the URL local. Press Ctrl+C to close it.


## Benchmark a batch of matched tasks

Run claude-boss benchmark pairs.json. Paths are relative to the manifest. Each array entry has baseline, candidate, baselinePassed and candidatePassed. Assign pass/fail using the same independent acceptance checks before comparing usage. Use equivalent tasks, model, effort and cache conditions. The report gives pass counts and median/range token deltas for pairs that both passed. It does not run Claude, infer correctness, or estimate Pro quota. Use these reports to compare observed token counts in your own workflow.
