export async function sendEmail({ to, subject, text, html }) {
  const base = process.env.NEXT_PUBLIC_API_URL; 
  const url = `${base}/email/send-email`;        

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, subject, text, html }),
  });

  if (!res.ok) {
    let body = 'unknown';
    try { body = await res.json(); } catch {}
    throw new Error(`Email send failed: ${res.status} ${JSON.stringify(body)}`);
  }
  return await res.json();
}
