import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// 配信元の選択と失敗時の停止を、Gitや実際の公開ファイルに触れず確認する。
function fixture(buildScript) {
  const temporaryRoot = path.resolve('tmp');
  fs.mkdirSync(temporaryRoot, { recursive: true });
  const root = fs.mkdtempSync(path.join(temporaryRoot, 'preview-publication-'));
  fs.mkdirSync(path.join(root, 'scripts'));
  fs.mkdirSync(path.join(root, 'dist'));
  fs.copyFileSync('publish.ps1', path.join(root, 'publish.ps1'));
  fs.writeFileSync(path.join(root, 'scripts/buildPreview.mjs'), buildScript);
  fs.writeFileSync(path.join(root, 'index.html'), 'published');
  fs.writeFileSync(path.join(root, 'dist/index.html'), 'production-19');
  return root;
}

function prepare(root) {
  return spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'publish.ps1', '-PrepareOnly'], {
    cwd: root, encoding: 'utf8', windowsHide: true,
  });
}

const previewBuild = `
import fs from 'node:fs';
import path from 'node:path';
const output = path.resolve('tmp/site-preview/dist');
fs.mkdirSync(path.join(output, 'catalog'), {recursive:true});
fs.writeFileSync(path.join(output, 'index.html'), 'preview-111');
fs.writeFileSync(path.join(output, 'catalog/index.json'), JSON.stringify(Array.from({length:111}, (_, id)=>({id}))));
fs.writeFileSync('tmp/previewBuild.json', JSON.stringify({output, count:111, draftCount:92}));
`;

test('GitHub publication uses the preview and leaves the production dist intact', { skip: process.platform !== 'win32' }, () => {
  const root = fixture(previewBuild);
  const result = prepare(root);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), 'preview-111');
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'catalog/index.json'))).length, 111);
  assert.equal(fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8'), 'production-19');
});

test('A failed preview build cannot publish a stale preview or production dist', { skip: process.platform !== 'win32' }, () => {
  const root = fixture(previewBuild + '\nprocess.exitCode = 7;');
  const result = prepare(root);
  assert.notEqual(result.status, 0);
  assert.equal(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), 'published');
  assert.ok(!fs.existsSync(path.join(root, 'catalog')));
});

test('A mismatched preview count stops before publication', { skip: process.platform !== 'win32' }, () => {
  const root = fixture(previewBuild.replace('count:111', 'count:19'));
  const result = prepare(root);
  assert.notEqual(result.status, 0);
  assert.equal(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), 'published');
});
