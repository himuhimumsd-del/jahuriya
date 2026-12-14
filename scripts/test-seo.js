const fs = require('fs');
const path = require('path');
const { EventEmitter } = require('events');
const { Writable } = require('stream');
const { handleRequest } = require('../serve.js');

const PUBLIC_PAGES = [
  '/',
  '/about/',
  '/features/',
  '/how-it-works/',
  '/safety/',
  '/privacy-policy/',
  '/terms-and-conditions/',
  '/refund-policy/',
  '/community-guidelines/',
  '/contact/',
  '/blog/'
];

function fetchUrl(pathname) {
  return new Promise((resolve) => {
    const req = new EventEmitter();
    req.url = pathname;
    req.headers = {};

    let statusCode = 200;
    const headers = {};
    let body = '';

    const res = new Writable({
      write(chunk, encoding, callback) {
        body += chunk.toString();
        callback();
      }
    });

    res.setHeader = (key, val) => {
      headers[key.toLowerCase()] = val;
    };
    res.writeHead = (code, hdrs) => {
      statusCode = code;
      if (hdrs) {
        for (const [k, v] of Object.entries(hdrs)) {
          headers[k.toLowerCase()] = v;
        }
      }
    };
    res.end = (chunk) => {
      if (chunk) body += chunk.toString();
      resolve({ statusCode, headers, body });
    };

    res.on('finish', () => {
      resolve({ statusCode, headers, body });
    });

    handleRequest(req, res);
  });
}

async function runTests() {
  console.log('========================================================');
  console.log('🚀 JAHURIYA AUTOMATED SEO & TECHNICAL VALIDATION SUITE');
  console.log('========================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Test Server HTTP Status for Public Pages
  console.log('--- 1. Testing Public Pages (HTTP 200) ---');
  const pageContents = {};
  for (const page of PUBLIC_PAGES) {
    try {
      const res = await fetchUrl(page);
      pageContents[page] = res.body;
      assert(res.statusCode === 200, `${page} returns HTTP 200 (Got ${res.statusCode})`);
      assert(res.headers['content-type'].includes('text/html'), `${page} Content-Type is text/html`);
      assert(res.headers['x-content-type-options'] === 'nosniff', `${page} has X-Content-Type-Options: nosniff`);
    } catch (err) {
      assert(false, `${page} failed to fetch: ${err.message}`);
    }
  }

  // 2. Test 404 Behavior for Unknown Routes
  console.log('\n--- 2. Testing 404 Status Code Handling ---');
  try {
    const res404 = await fetchUrl('/non-existent-random-route-9988');
    assert(res404.statusCode === 404, `/non-existent-random-route-9988 returns genuine HTTP 404 (Got ${res404.statusCode})`);
    assert(res404.body.includes('Page Not Found'), `404 page body contains branded "Page Not Found" text`);
  } catch (err) {
    assert(false, `404 test failed: ${err.message}`);
  }

  // 3. Test robots.txt & sitemap.xml
  console.log('\n--- 3. Testing robots.txt & sitemap.xml ---');
  try {
    const robots = await fetchUrl('/robots.txt');
    assert(robots.statusCode === 200, `/robots.txt returns HTTP 200`);
    assert(robots.body.includes('Sitemap: https://jahuriya.com/sitemap.xml'), `robots.txt references sitemap.xml`);
    assert(robots.body.includes('Disallow: /app/'), `robots.txt disallows private /app/ route`);
    assert(robots.body.includes('Disallow: /admin/'), `robots.txt disallows private /admin/ route`);

    const sitemap = await fetchUrl('/sitemap.xml');
    assert(sitemap.statusCode === 200, `/sitemap.xml returns HTTP 200`);
    assert(sitemap.headers['content-type'].includes('xml'), `sitemap Content-Type is XML`);
    assert(sitemap.body.includes('<loc>https://jahuriya.com/</loc>'), `sitemap contains homepage`);
    assert(!sitemap.body.includes('/app/'), `sitemap excludes private /app/ routes`);
  } catch (err) {
    assert(false, `Robots/sitemap test failed: ${err.message}`);
  }

  // 4. Test On-Page SEO: Unique Titles, Meta Descriptions, Canonicals & Headings
  console.log('\n--- 4. Testing On-Page SEO Elements & Heading Hierarchy ---');
  const seenTitles = new Set();
  const seenDescriptions = new Set();

  for (const page of PUBLIC_PAGES) {
    const html = pageContents[page];
    if (!html) continue;

    // Title tag
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    assert(title.length > 10, `${page} has descriptive title: "${title.substring(0, 45)}..."`);
    assert(!seenTitles.has(title), `${page} title is unique across the site`);
    seenTitles.add(title);

    // Meta Description
    const descMatch = html.match(/<meta\s+name=["']description["']\s+content="([^"]+)"/i) || html.match(/<meta\s+name=["']description["']\s+content='([^']+)'/i);
    const desc = descMatch ? descMatch[1].trim() : '';
    assert(desc.length >= 50, `${page} has meta description (${desc.length} chars)`);
    assert(!seenDescriptions.has(desc), `${page} meta description is unique`);
    seenDescriptions.add(desc);

    // Canonical link
    const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    assert(canonMatch !== null, `${page} has a canonical link tag`);
    if (canonMatch) {
      assert(canonMatch[1].startsWith('https://jahuriya.com'), `${page} canonical uses production domain: ${canonMatch[1]}`);
    }

    // Exactly one H1
    const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
    assert(h1Matches.length === 1, `${page} contains exactly one H1 tag (Found ${h1Matches.length})`);

    // Viewport check (user-scalable must NOT be no)
    const viewportMatch = html.match(/<meta\s+name=["']viewport["']\s+content=["']([^"']+)["']/i);
    assert(viewportMatch && !viewportMatch[1].includes('user-scalable=no'), `${page} allows zoom (user-scalable=no absent)`);
  }

  // 5. Test JSON-LD Structured Data Parsing
  console.log('\n--- 5. Testing JSON-LD Structured Data Schemas ---');
  for (const page of PUBLIC_PAGES) {
    const html = pageContents[page];
    if (!html) continue;

    const jsonLdRegex = /<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi;
    let match;
    let schemaFound = false;

    while ((match = jsonLdRegex.exec(html)) !== null) {
      schemaFound = true;
      try {
        const parsed = JSON.parse(match[1]);
        assert(parsed !== null && typeof parsed === 'object', `${page} contains valid JSON-LD (${parsed['@type'] || parsed['@graph']?.[0]?.['@type'] || 'Graph'})`);
      } catch (e) {
        assert(false, `${page} has INVALID JSON-LD: ${e.message}`);
      }
    }
    assert(schemaFound, `${page} includes structured data`);
  }

  // 6. Test Internal Links Integrity (No broken links among public pages)
  console.log('\n--- 6. Testing Internal Links Integrity ---');
  const allInternalLinks = new Set();
  for (const page of PUBLIC_PAGES) {
    const html = pageContents[page];
    if (!html) continue;

    const hrefRegex = /href=["'](\/[^"']*)["']/g;
    let m;
    while ((m = hrefRegex.exec(html)) !== null) {
      const link = m[1].split('#')[0].split('?')[0];
      if (link && link.startsWith('/') && !link.startsWith('//') && !link.startsWith('/css/') && !link.startsWith('/js/') && !link.startsWith('/assets/')) {
        allInternalLinks.add(link);
      }
    }
  }

  for (const link of allInternalLinks) {
    const normalizedLink = link.endsWith('/') ? link : link + '/';
    const isKnown = PUBLIC_PAGES.includes(normalizedLink) || PUBLIC_PAGES.includes(link) || link === '/';
    assert(isKnown, `Internal link ${link} points to a valid registered public route`);
  }

  // Final Summary
  console.log('\n========================================================');
  console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('========================================================');

  if (failed > 0) {
    process.exit(1);
  } else {
    console.log('🎉 ALL AUTOMATED TECHNICAL SEO TESTS PASSED SUCCESSFULLY!');
  }
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
