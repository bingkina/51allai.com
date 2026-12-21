#!/usr/bin/env node
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const { parse } = require('hexo-front-matter');
const { marked } = require('marked');

const project = path.resolve(__dirname, '..');
const events = new Set([
  'images_review', 'images_approved', 'r2_uploaded', 'draft_ready', 'publish_approved',
  'pushed', 'live', 'xhs_ready', 'wechat_ready', 'xhs_saved', 'wechat_saved', 'blocked'
]);

function fingerprint(data) {
  return createHash('sha256').update(data).digest('hex');
}

function writeAtomic(file, data) {
  const temp = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temp, data, { flag: 'wx' });
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

function saveJson(file, value) {
  writeAtomic(file, JSON.stringify(value, null, 2) + '\n');
}

function plainText(tokens) {
  return tokens.map(token => {
    if (token.type === 'br') return '\n';
    if (token.type === 'html' || token.type === 'image') return '';
    if (token.tokens) return plainText(token.tokens);
    return token.text || '';
  }).join('');
}

function extract(source, tags) {
  const { title, _content } = parse(source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'));
  if (typeof title !== 'string' || !title.trim() || !_content.trim()) {
    throw new Error('请检查文章的 YAML title 和正文。');
  }
  // 只读取开篇连续引用行，防止 Markdown 把紧接的封面或正文当作引用的续行。
  const body = _content.trimStart();
  const quote = body.match(/^(?:[ \t]*>[^\n]*(?:\n|$))+/)?.[0] || '';
  const summary = plainText(marked.lexer(quote)).trim();
  const labels = new Map();
  for (const item of ['AI资讯', 'AI玩家', ...tags]) {
    const tag = item.trim().replace(/^#+/, '');
    if (!tag || /[#\s]/.test(tag)) throw new Error('每个话题用一个参数传入，不能含空格或多个 #。');
    if (!labels.has(tag.toLowerCase())) labels.set(tag.toLowerCase(), '#' + tag);
  }
  const topics = [...labels.values()];
  const note = summary ? { title: title.trim(), body: summary + '\n\n' + topics.join(' ') } : null;
  return { markdown: '# ' + title.trim() + '\n\n' + body, note };
}

function orderedPages(dir) {
  const pages = JSON.parse(fs.readFileSync(path.join(dir, 'pages.json'), 'utf8'));
  if (!Array.isArray(pages) || pages.length < 2) throw new Error('至少需要两张独立信息图。');
  const seen = new Set();
  return pages.sort((a, b) => a.page - b.page).map(({ page, total, file }, index) => {
    if (page !== index + 1 || total !== pages.length) throw new Error('角标缺页、重复或总页数不符。');
    const stem = String(page).padStart(2, '0');
    if (typeof file !== 'string' || path.parse(file).name !== stem ||
        path.basename(file) !== file || !/\.(png|jpe?g|webp)$/i.test(file)) {
      throw new Error('文件名应与可见角标一致，如 ' + stem + '.png。');
    }
    const image = path.join(dir, file);
    const stat = fs.lstatSync(image);
    if (!stat.isFile() || !stat.size) throw new Error('缺少图片或图片为空：' + file);
    const digest = fingerprint(fs.readFileSync(image));
    if (seen.has(digest)) throw new Error('出现重复图片：' + file);
    seen.add(digest);
    return image;
  });
}

function run(command, file, args, root = project, output = path.join(os.homedir(), 'Documents', '51allai-content')) {
  const article = path.resolve(root, file);
  const relative = path.relative(root, article);
  const match = relative.match(/^source\/_(?:drafts|posts)\/(.+)\.md$/);
  if (!match) throw new Error('请指定 source/_drafts 或 source/_posts 中的 Markdown 文件。');
  const raw = fs.readFileSync(article, 'utf8');
  const version = fingerprint(raw);
  // 同一篇文章从草稿移入正式目录后沿用进度。每次正文或元数据变化都使用独立素材目录。
  const folder = path.join(output, match[1] + '.article');
  const dir = path.join(folder, version.slice(0, 16));
  const stateFile = path.join(folder, 'status.json');
  const xhs = path.join(dir, 'xiaohongshu');
  const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : { history: [] };
  const current = state.history.filter(entry => entry.version === version);
  const context = { relative, version, dir, stateFile };

  if (command === 'status') return { ...context, current, previous: state.history.length - current.length };
  if (command === 'pages') return { ...context, files: orderedPages(xhs) };
  if (command === 'record') {
    const [event, detail] = args;
    if (!events.has(event) || !detail?.trim() || args.length !== 2) {
      throw new Error('需要有效的事件名和一条核验说明，见 docs/content-workflow.md。');
    }
    if (!current.some(item => item.event === event && item.detail === detail)) {
      fs.mkdirSync(folder, { recursive: true });
      state.history.push({ event, detail, relative, version, time: new Date().toISOString() });
      saveJson(stateFile, state);
    }
    return { ...context, event };
  }
  if (command !== 'prepare') throw new Error('可用命令为 status、record、prepare、pages。');
  const { markdown, note } = extract(raw, args);
  fs.mkdirSync(xhs, { recursive: true });
  fs.mkdirSync(path.join(dir, 'wechat'), { recursive: true });
  writeAtomic(path.join(dir, 'article.md'), markdown);
  if (note) saveJson(path.join(xhs, 'note.json'), note);
  return { ...context, note, warning: note ? null : '缺少开头引用，请核对原文后再准备小红书文案。' };
}

if (require.main === module) {
  const [command, file, ...args] = process.argv.slice(2);
  try {
    if (!file) throw new Error('用法：node .tools/syndicate.js <命令> <文章.md> [参数]，见 docs/content-workflow.md');
    console.log(JSON.stringify(run(command, file, args), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { extract, orderedPages, run };
