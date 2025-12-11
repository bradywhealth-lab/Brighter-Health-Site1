
exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  try {
    const payload = JSON.parse(event.body || '{}');
    // The function log will show up in Netlify function logs.
    console.log('Event Log:', payload);
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e) {
    console.error('Parse error', e);
    return { statusCode: 400, body: 'Bad Request' };
  }
};
