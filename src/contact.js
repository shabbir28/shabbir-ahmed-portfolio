// Public Web3Forms form ID. Submissions go to the inbox configured in Web3Forms.
const formId = '5d0c596c-dbd8-4d62-8f16-53aa7f535b28';

export function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.trim())) {
    errors.email = 'Enter a valid email address, like name@example.com.';
  }
  if (!message.trim()) errors.message = 'Write a message.';
  return errors;
}

export async function sendMessage({ name, email, message }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: formId,
        subject: 'New message from Shabbir Ahmed’s portfolio',
        from_name: 'Portfolio Contact',
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }),
    });
    if (!response.ok || (await response.json()).success !== true) {
      throw new Error('Submission not confirmed');
    }
  } finally {
    clearTimeout(timer);
  }
}
