import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const cli = fileURLToPath(new URL('../bin/claude-boss.js', import.meta.url));

test('setup and restore preserve unrelated preferences in a disposable config', (t) => {
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'boss-config-test-'));
  t.after(() => fs.rmSync(sandbox, { recursive: true, force: true }));
  const config = path.join(sandbox, 'claude profile');
  fs.mkdirSync(config);
  const settings = path.join(config, 'settings.json');
  const instructions = path.join(config, 'CLAUDE.md');
  const state = path.join(config, 'claude-boss-state.json');
  const router = path.join(config, 'skills', 'claude-boss-router', 'SKILL.md');
  const existingHook = { hooks: [{ type: 'command', command: 'node existing-fixture.js' }] };
  const original = { model: 'opus', effortLevel: 'high', permissions: { deny: ['Read'] }, hooks: { UserPromptSubmit: [existingHook] } };
  fs.writeFileSync(settings, JSON.stringify(original));
  fs.writeFileSync(instructions, '# User settings\n');
  const invoke = (...args) => spawnSync(process.execPath, [cli, ...args], {
    cwd: sandbox,
    env: { ...process.env, CLAUDE_CONFIG_DIR: config },
    encoding: 'utf8',
  });
  const run = (...args) => {
    const out = invoke(...args);
    assert.equal(out.status, 0, out.stderr || out.error?.message);
    return out.stdout;
  };
  const readSettings = () => JSON.parse(fs.readFileSync(settings, 'utf8'));
  assert.deepEqual(JSON.parse(run('status')), { model: 'opus', effort: 'high', router: false, managed: false });

  run('setup', 'balanced');
  run('setup', 'economy');
  assert.deepEqual(JSON.parse(run('status')), { model: 'haiku', effort: 'low', router: true, managed: true });
  const active = readSettings();
  assert.equal(active.hooks.UserPromptSubmit.length, 2);
  assert.deepEqual(active.hooks.UserPromptSubmit[0], existingHook);
  assert.deepEqual(active.permissions, original.permissions);
  assert.equal(fs.readFileSync(instructions, 'utf8').match(/<!-- claude-boss -->/g).length, 2);
  assert.ok(fs.existsSync(state));

  fs.writeFileSync(settings, JSON.stringify({ ...active, model: 'sonnet', customSetting: 'preserve' }));
  run('restore');
  assert.deepEqual(readSettings(), { ...original, model: 'sonnet', customSetting: 'preserve' });
  assert.equal(fs.readFileSync(instructions, 'utf8'), '# User settings\n');
  assert.equal(fs.existsSync(state), false);
  assert.equal(fs.existsSync(router), false);
  assert.ok(fs.existsSync(path.join(config, 'claude-boss-runtime')));
  assert.match(run('restore'), /No Claude BOSS settings to restore/);

  fs.mkdirSync(path.dirname(router), { recursive: true });
  fs.writeFileSync(router, 'custom fixture skill');
  const out = invoke('setup', 'balanced');
  assert.equal(out.status, 1);
  assert.match(out.stderr, /custom router already occupies/);
  assert.equal(fs.readFileSync(router, 'utf8'), 'custom fixture skill');
  assert.deepEqual(readSettings(), { ...original, model: 'sonnet', customSetting: 'preserve' });
});
