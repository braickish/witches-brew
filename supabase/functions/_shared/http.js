// What both leaderboard functions need to answer the browser.
const ALLOWED_ORIGIN = /^(https:\/\/(www\.)?braickish\.com|https:\/\/braickish\.github\.io|http:\/\/localhost:\d+)$/; // (braickish.com since the org site moved there; github.io redirects)

function corsHeaders(req) {
  const origin = req.headers.get('origin') ?? '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN.test(origin) ? origin : 'https://braickish.com',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    Vary: 'Origin',
  };
}

export function preflight(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(req) });
  if (req.method !== 'POST') return json(req, 405, { error: 'post_only' });
  return null;
}

export function json(req, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), 'Content-Type': 'application/json' },
  });
}
