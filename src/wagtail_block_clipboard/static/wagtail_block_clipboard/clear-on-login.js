// On a shared computer, copied blocks must not outlive the session. The login page is
// where every way out of a session ends up (logout, expiry, browser reopened).
if (document.querySelector('form.login-form')) {
  try {
    // Same key as STORAGE_KEY in block-clipboard.js.
    localStorage.removeItem('wagtail-block-clipboard');
  } catch {
    // Storage disabled: nothing to clear.
  }
}
