const form = document.querySelector<HTMLFormElement>('#contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  form.querySelectorAll('.err').forEach((n) => n.remove());
  let ok = true;
  form.querySelectorAll<HTMLInputElement>('[required]').forEach((f) => {
    if (!f.value.trim()) {
      ok = false;
      const d = document.createElement('div');
      d.className = 'err'; d.id = f.id + '-err'; d.textContent = 'Required';
      f.setAttribute('aria-describedby', d.id);
      f.after(d);
    }
  });
  if (ok) form.replaceWith(Object.assign(document.createElement('p'), { className: 'lead', textContent: 'Thank you! (demo form, nothing was sent)' }));
});
