import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import workflow from '../.tools/syndicate.js';

const source = [
  '---', 'title: "新模型: 使用方法"', 'sources: [资料]', '---',
  '> **第一行**', '> [第二行](https://example.com)',
  '![网站封面](https://images.51allai.com/blog/cover.png)', '', '## 正文', '', '> 其他引用'
].join('\r\n');

function temporaryDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), '51allai-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('三端副本只保留原题和正文，笔记只提取开篇引用并去重话题', () => {
  const { markdown, note } = workflow.extract(source, ['#AI资讯', '模型', '#模型']);
  assert.equal(markdown, '# 新模型: 使用方法\n\n' + source.split('---\r\n').at(-1).replaceAll('\r\n', '\n'));
  assert.deepEqual(note, { title: '新模型: 使用方法', body: '第一行\n第二行\n\n#AI资讯 #AI玩家 #模型' });
  assert.equal(workflow.extract(source.replace('> **第一行**', '无摘要'), []).note, null);
});

test('角标顺序独立于清单顺序，缺页、重号、重复文件不可用', t => {
  const dir = temporaryDir(t);
  const pages = [{ page: 2, total: 2, file: '02.png' }, { page: 1, total: 2, file: '01.png' }];
  function check(rows) {
    fs.writeFileSync(path.join(dir, 'pages.json'), JSON.stringify(rows));
    return workflow.orderedPages(dir);
  }
  for (const { file } of pages) fs.writeFileSync(path.join(dir, file), file);
  assert.deepEqual(check(pages).map(file => path.basename(file)), ['01.png', '02.png']);
  assert.throws(() => check([pages[1], pages[1]]), /角标/);
  assert.throws(() => check(pages.map(item => ({ ...item, total: 3 }))), /角标/);
  fs.copyFileSync(path.join(dir, '02.png'), path.join(dir, '01.png'));
  assert.throws(() => check(pages), /重复图片/);
});

test('草稿移入正式目录后可接续，重复事件去重，改稿后隔离旧进度和素材', t => {
  const root = temporaryDir(t);
  const draft = 'source/_drafts/test.md';
  const post = 'source/_posts/test.md';
  const execute = (action, file, args = []) => workflow.run(action, file, args, root, path.join(root, 'output'));
  for (const file of [draft, post]) fs.mkdirSync(path.join(root, path.dirname(file)), { recursive: true });
  fs.writeFileSync(path.join(root, draft), source);
  execute('record', draft, ['draft_ready', '测试稿']);
  execute('record', draft, ['draft_ready', '测试稿']);
  fs.renameSync(path.join(root, draft), path.join(root, post));
  assert.equal(execute('status', post).current.length, 1);
  const { dir } = execute('prepare', post);
  assert.ok(fs.existsSync(path.join(dir, 'xiaohongshu/note.json')));
  assert.equal(fs.readFileSync(path.join(root, post), 'utf8'), source);
  fs.appendFileSync(path.join(root, post), '\n改稿');
  const next = execute('status', post);
  assert.equal(next.previous, 1);
  assert.deepEqual(next.current, []);
  assert.notEqual(next.dir, dir);
});
