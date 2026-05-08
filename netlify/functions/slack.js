exports.handler = async function(event) {
  const { webhookUrl, text } = JSON.parse(event.body);
  await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  return { statusCode: 200, body: JSON.stringify({ ok: true }) };
};
