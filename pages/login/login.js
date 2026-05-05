/* ============================================
   SCREEN – Log In
   ============================================ */

function renderLogin() {
  const draft = state.loginDraft;

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen auth-screen auth-screen--figma">
    ${renderAuthHero({
      title: 'Welcome back',
      subtitle: 'Log in to access your profile and keep saving favorites.',
    })}

    <div class="signup-cards-wrap signup-step-panel auth-panel auth-panel--compact auth-line-panel">
      ${renderAuthInput({ id: 'login-email', label: 'Email', value: draft.email, scope: 'login', field: 'email', type: 'email', placeholder: 'name@example.com' })}
      ${renderAuthInput({ id: 'login-password', label: 'Password', value: draft.password, scope: 'login', field: 'password', type: 'password', placeholder: 'Your password' })}
      <p class="signup-footnote">Demo login accepts any valid email and a password with at least 6 characters.</p>
    </div>

    <p id="login-error" class="form-error" role="alert"></p>

    <div class="auth-actions">
      <button type="button" id="login-submit-btn" class="btn btn-primary button button--primary button--lg button--block" data-action="submit-login" aria-label="Log in">
        Log in
      </button>
      <button type="button" class="auth-switch-link" data-action="open-create-user-from-login" aria-label="Create user">
        Create your account
      </button>
    </div>
  </div>`;
}
