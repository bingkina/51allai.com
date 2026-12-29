// npm run build 后执行。只读 public，不提交任何网址。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const map = fs.readFileSync('public/sitemap.xml', 'utf8');
const urls = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
const paths = new Set(urls);
assert.equal(paths.size, urls.length, '站点地图存在重复网址');
const posts = urls.filter(path => path.startsWith('/posts/'));
const topics = urls.filter(path => /^\/topics\/[^/]+\/$/.test(path));
assert(posts.length && topics.length && paths.has('/archives/'), '缺少文章、专题或归档');
function read(path) {
  const $ = JSDOM.fragment(fs.readFileSync('public' + decodeURIComponent(path) + 'index.html', 'utf8'));
  assert.equal($.querySelector('link[rel="canonical"]').getAttribute('href'), 'https://51allai.com' + path, path);
  assert.doesNotMatch($.querySelector('meta[name="robots"]').getAttribute('content') || '', /noindex/i, path);
  return $;
}
function links($, selector) {
  return new Set([...$.querySelectorAll(selector)].map(el => new URL(el.getAttribute('href'), 'https://51allai.com').pathname));
}
const home = links(read('/'), 'a[href]');
const archive = links(read('/archives/'), '.archive-article-link');
assert(home.has('/archives/'), '首页缺少归档入口');
const timelines = new Map();
for (const path of topics) {
  assert(home.has(path), '首页缺少专题 ' + path);
  const $ = read(path);
  const stories = links($, '.topic-story-list a');
  assert(stories.size, '空专题 ' + path);
  for (const url of links($, '.topic-page a[href^="/posts/"]')) assert(paths.has(url), '专题链接失效 ' + url);
  timelines.set(path, stories);
  console.log(path, stories.size);
}
let covered = 0;
for (const path of posts) {
  assert(archive.has(path), '归档遗漏 ' + path);
  const refs = links(read(path), 'nav[aria-label="相关专题"] a');
  if (refs.size) covered++;
  for (const [topic, stories] of timelines) {
    assert.equal(refs.has(topic), stories.has(path), '专题与文章链接不一致 ' + topic + path);
  }
}
console.log('站点地图网址', paths.size, '归档覆盖文章', posts.length, '带专题入口文章', covered);
