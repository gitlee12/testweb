// fetch.js — 디자인 트렌드 RSS 어그리게이터
// 사용법: npm run fetch
import Parser from 'rss-parser';
import fs from 'fs/promises';

const parser = new Parser({
  headers: {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  },
  timeout: 20000,
  customFields: {
    item: ['media:content', 'media:thumbnail', 'enclosure', 'content:encoded']
  }
});

// 매체 추가/제거는 여기서
const SOURCES = [
  { name: 'The Dieline', url: 'https://thedieline.com/feed/', category: 'packaging' },
  { name: 'Core77', url: 'https://www.core77.com/feed', category: 'industrial' },
  { name: 'Design Milk', url: 'https://design-milk.com/feed/', category: 'design' },
  { name: 'Designboom', url: 'https://www.designboom.com/feed/', category: 'design' },
  { name: 'Dezeen', url: 'https://www.dezeen.com/feed/', category: 'design' },
  { name: 'AIGA Eye on Design', url: 'https://eyeondesign.aiga.org/feed/', category: 'branding' },
  { name: 'Creative Boom', url: 'https://www.creativeboom.com/feed/', category: 'design' },
];

const PER_SOURCE = 8;

function extractSnippet(item) {
  const text = item.contentSnippet || item.content || '';
  return text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 220);
}

function extractImage(item) {
  if (item['media:content']?.$?.url) return item['media:content'].$.url;
  if (item['media:content']?.url) return item['media:content'].url;
  if (item['media:thumbnail']?.$?.url) return item['media:thumbnail'].$.url;
  if (item['media:thumbnail']?.url) return item['media:thumbnail'].url;
  if (item.enclosure?.url) return item.enclosure.url;
  const html = item['content:encoded'] || item.content || '';
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/);
  return match ? match[1] : null;
}

async function fetchAll() {
  const allItems = [];

  for (const source of SOURCES) {
    try {
      process.stdout.write(`Fetching ${source.name}... `);
      const feed = await parser.parseURL(source.url);
      const items = feed.items.slice(0, PER_SOURCE).map(item => ({
        source: source.name,
        category: source.category,
        title: item.title || '(제목 없음)',
        link: item.link,
        date: item.isoDate || item.pubDate || new Date().toISOString(),
        snippet: extractSnippet(item),
        image: extractImage(item),
      }));
      allItems.push(...items);
      console.log(`✓ ${items.length}개`);
    } catch (err) {
      console.log(`✗ 실패 (${err.message})`);
    }
  }

  allItems.sort((a, b) => new Date(b.date) - new Date(a.date));

  const data = {
    updatedAt: new Date().toISOString(),
    sources: SOURCES.map(s => s.name),
    items: allItems,
  };

  await fs.writeFile('feeds.js', `window.FEED_DATA = ${JSON.stringify(data, null, 2)};\n`);
  console.log(`\n✓ 총 ${allItems.length}개 저장 → feeds.js`);
}

fetchAll().catch(err => {
  console.error('오류:', err);
  process.exit(1);
});
