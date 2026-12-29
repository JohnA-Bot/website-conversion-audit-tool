// First-pass conversion audit for a business web page.
function auditHtml(html = '') {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const checks = [
    ['title', /<title>[^<]{3,}<\/title>/i.test(html)],
    ['meta description', /<meta[^>]+name=["']description["']/i.test(html)],
    ['single H1', (html.match(/<h1[\s>]/gi) || []).length === 1],
    ['call to action', /(book|call|get started|contact|request|quote)/i.test(text)],
    ['phone or email', /(\+?\d[\d\s-]{7,}\d|[\w.]+@[\w.]+\.\w+)/.test(text)],
    ['enquiry form', /<form[\s>]/i.test(html)],
    ['image alt text', !/<img(?![^>]*alt=)/i.test(html)],
  ];
  const passed = checks.filter(([, ok]) => ok).map(([name]) => name);
  const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
  return { score: Math.round((passed.length / checks.length) * 100), passed, failed };
}

if (require.main === module) {
  const url = process.argv[2];
  if (!url) { console.error('Usage: node audit.js https://example.com'); process.exit(1); }
  fetch(url).then(r => r.text()).then(html => {
    console.log(url, JSON.stringify(auditHtml(html), null, 2));
  }).catch(err => { console.error(err.message); process.exit(1); });
}
module.exports = { auditHtml };
