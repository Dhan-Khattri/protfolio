// Sends the contact form without leaving the page.
// If this script doesn't load, the form still posts to FormSubmit normally.
{
  const form = document.getElementById('contact-form');
  const status = document.getElementById('cf-status');
  const button = form.querySelector('button');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';
    // FormSubmit can take a minute to answer, so reassure the visitor while waiting.
    const slow = setTimeout(() => {
      status.textContent = 'Still sending. This can take a minute, so please keep this page open.';
    }, 5000);
    try {
      const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: AbortSignal.timeout(120000),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
      form.reset();
      status.textContent = 'Message sent. Thank you, I’ll reply by email.';
    } catch (err) {
      console.error('Contact form:', err);
      status.textContent = err.name === 'TimeoutError'
        ? 'No reply yet, so your message may or may not have arrived. To be sure, email me at bkhattri16@gmail.com.'
        : 'Your message couldn’t be sent. Please try again, or email me at bkhattri16@gmail.com.';
    } finally {
      clearTimeout(slow);
      button.disabled = false;
      button.textContent = 'Send message';
    }
  });
}
