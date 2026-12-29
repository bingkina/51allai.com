// 专题列表和站点地图使用相同的匹配规则。
function matchesTopic(post, tags) {
  return post.published !== false && post.tags &&
    post.tags.toArray().some(tag => tags.includes(tag.name));
}

hexo.extend.helper.register('topic_posts', function (tags) {
  if (!Array.isArray(tags)) return [];
  return this.site.posts.toArray()
    .filter(post => matchesTopic(post, tags))
    .sort((a, b) => b.date - a.date);
});

hexo.extend.helper.register('article_topics', function (post) {
  return this.site.pages.toArray()
    .filter(page => Array.isArray(page.topic_tags) && matchesTopic(post, page.topic_tags))
    .sort((a, b) => a.path.localeCompare(b.path));
});

// 仅更新实际包含动态文章列表的页面，保持原有文章 lastmod。
hexo.extend.filter.register('after_generate', async function () {
  const route = this.route.get('sitemap.xml');
  if (!route) return;
  const { text } = require('node:stream/consumers');
  const xml = await text(route);
  const posts = this.locals.get('posts').toArray().filter(post => post.published !== false);
  if (!posts.length) return;
  const dates = new Map();
  for (const page of this.locals.get('pages').toArray()) {
    if (!Array.isArray(page.topic_tags)) continue;
    const latest = posts.filter(post => matchesTopic(post, page.topic_tags))
      .reduce((date, post) => post.date > date ? post.date : date, page.updated || page.date);
    dates.set(page.permalink, latest.toISOString().slice(0, 10));
  }
  const archive = this.config.url.replace(/\/$/, '') + '/archives/';
  let output = xml.replace(/<url>[\s\S]*?<\/url>/g, entry => {
    const date = dates.get(entry.match(/<loc>([^<]+)<\/loc>/)?.[1]);
    return date ? entry.replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>' + date + '</lastmod>') : entry;
  });
  if (this.route.get('archives/index.html') && !output.includes('<loc>' + archive + '</loc>')) {
    output = output.replace('</urlset>', '  <url><loc>' + archive + '</loc></url>\n</urlset>');
  }
  if (output !== xml) this.route.set('sitemap.xml', output);
});
