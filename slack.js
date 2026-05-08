exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { webhookUrl, text } = JSON.parse(event.body);

  if (!webhookUrl || !webhookUrl.startsWith('https://hooks.slack.com/')) {
    return { statusCode: 400, body: 'Invalid webhook URL' };
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  const result = await response.text();
  return {
    statusCode: 200,
    headers: { 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify({ ok: result === 'ok' }),
  };
};
