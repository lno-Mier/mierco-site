// TC-10 / TC-11 / TC-12: server-side tests of /api/contact.php on the DEPLOYED site.
// How to run: open https://<site>/en/contact/ → DevTools (F12) → Console → paste this file → Enter.
// It runs in the real browser, so the InfinityFree browser check does not block it.
// Set WRITE = true to also run the cases that store messages (valid message + rate limit).
(async () => {
  const WRITE = false;
  const url = '/api/contact.php';
  const valid = { name: 'Test Runner', email: 'test@example.com', message: 'Automated test message (TC-11).', lang: 'kk', website: '', elapsed_ms: 8000 };
  const post = (body, type = 'application/json') =>
    fetch(url, { method: 'POST', headers: { 'Content-Type': type, Accept: 'application/json' }, body });

  const cases = [
    ['GET is rejected', () => fetch(url, { headers: { 'Content-Type': 'application/json' } }), 405, 'method'],
    ['Body is not JSON', () => post('not json'), 400, 'validation'],
    ['Missing fields', () => post(JSON.stringify({ lang: 'en' })), 422, 'validation'],
    ['Invalid email', () => post(JSON.stringify({ ...valid, email: 'mansur@' })), 422, 'validation'],
    ['Message too short', () => post(JSON.stringify({ ...valid, message: 'short' })), 422, 'validation'],
    ['Message too long (2001)', () => post(JSON.stringify({ ...valid, message: 'x'.repeat(2001) })), 422, 'validation'],
    ['Body larger than 10 KB', () => post(JSON.stringify({ ...valid, message: 'x'.repeat(12000) })), 413, 'validation'],
    ['Honeypot filled', () => post(JSON.stringify({ ...valid, website: 'http://spam.example' })), 400, 'spam'],
    ['Sent too fast (< 3 s)', () => post(JSON.stringify({ ...valid, elapsed_ms: 500 })), 400, 'spam'],
  ];
  if (WRITE) {
    cases.push(['Valid message (kk) is stored', () => post(JSON.stringify(valid)), 201, null]);
    for (let i = 2; i <= 6; i++) {
      cases.push([`Rate limit, message ${i} in the same hour`, () => post(JSON.stringify(valid)), i <= 5 ? 201 : 429, i <= 5 ? null : 'rate_limited']);
    }
  }

  const rows = [];
  for (const [name, run, expStatus, expError] of cases) {
    try {
      const res = await run();
      const json = await res.json().catch(() => null);
      const error = json ? (json.ok ? null : json.error) : '(no JSON)';
      rows.push({ test: name, expected: `${expStatus} ${expError ?? 'ok'}`, actual: `${res.status} ${error ?? 'ok'}`, pass: res.status === expStatus && error === expError });
    } catch (e) {
      rows.push({ test: name, expected: `${expStatus} ${expError ?? 'ok'}`, actual: String(e), pass: false });
    }
  }
  console.table(rows);
  console.log(`${rows.filter((r) => r.pass).length}/${rows.length} passed — ${new Date().toISOString()}`);
})();
