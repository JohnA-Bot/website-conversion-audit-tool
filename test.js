const assert = require('assert');
const { auditHtml } = require('./audit');
const good = auditHtml('<title>Book a plumber</title><meta name="description" content="Fast local plumbers"><h1>Book a plumber today</h1><form></form><p>Call +234 800 000 0000</p><img alt="team">');
assert.strictEqual(good.score, 100);
const bad = auditHtml('<p>Welcome to our website</p>');
assert.ok(bad.score < 50);
console.log('All checks passed:', { good: good.score, bad: bad.score });
