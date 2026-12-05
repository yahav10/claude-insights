import { beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

describe('first-run CLI example', () => {
  beforeAll(() => {
    execFileSync('npm', ['run', 'build'], { cwd: projectRoot });
  });

  it('generates reviewable files without history output', () => {
    const outputDirectory = mkdtempSync(join(tmpdir(), 'insights-first-run-'));

    try {
      const output = execFileSync(process.execPath, [
        'bin/claude-insights.js',
        'analyze',
        'examples/first-run/report.html',
        '-o', outputDirectory,
        '--no-history',
      ], { cwd: projectRoot, encoding: 'utf8' });

      expect(output).toContain('1 friction areas');
      expect(output).toContain('2 tasks, 1 skills generated');
      expect(output).toContain('test with /build-failures');
      expect(output).not.toContain('Trend');
      expect(existsSync(join(outputDirectory, 'insights-todo.md'))).toBe(true);
      expect(existsSync(join(outputDirectory, 'CLAUDE.md-additions.md'))).toBe(true);
    } finally {
      rmSync(outputDirectory, { recursive: true, force: true });
    }
  });
});
