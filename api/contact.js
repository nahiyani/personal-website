const RESEND_API_URL = 'https://api.resend.com/emails';
const RECIPIENT = 'nahiyan.ishtiaque@gmail.com';

async function sendEmail(apiKey, email) {
  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(email)
  });

  if (!response.ok) {
    console.error('Resend rejected a contact email with status', response.status);
    throw new Error('Email delivery failed');
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid form submission' });
  }
  if (typeof body.website === 'string' && body.website.trim()) {
    return res.status(400).json({ error: 'Invalid form submission' });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || name.length > 100 || !validEmail || email.length > 254 || !message || message.length > 5000) {
    return res.status(400).json({ error: 'Please provide a valid name, email address, and message.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error('Contact form email settings are missing RESEND_API_KEY or CONTACT_FROM_EMAIL');
    return res.status(500).json({ error: 'The contact form is not configured.' });
  }

  const safeName = name.replace(/[\r\n]+/g, ' ');

  try {
    await sendEmail(apiKey, {
      from,
      to: [RECIPIENT],
      reply_to: email,
      subject: 'Website message from ' + safeName,
      text: 'From: ' + name + ' <' + email + '>\n\n' + message
    });

    await sendEmail(apiKey, {
      from,
      to: [email],
      subject: 'Thanks for reaching out',
      text: 'Hi ' + name + ',\n\nThanks for your message. I will reply to you as soon as possible.\n\nNahiyan'
    });
  } catch (error) {
    console.error('Contact form email delivery failed:', error instanceof Error ? error.message : 'Unknown error');
    return res.status(502).json({ error: 'We could not complete email delivery. Please email me directly instead.' });
  }

  return res.status(200).json({ message: 'Your message has been sent.' });
};
