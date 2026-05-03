/* ============================================
   SCREEN – Log In
   ============================================ */

function renderLogin() {
  const draft = state.loginDraft;

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen auth-screen">
    ${renderAuthHero({
      badge: 'Save Account',
      title: 'Log in',
      subtitle: 'Enter your email and password to access your profile and continue saving items from your cart.',
    })}

    <div class="signup-cards-wrap signup-step-panel auth-panel auth-panel--compact">
      ${renderAuthInput({ id: 'login-email', label: 'Email', value: draft.email, scope: 'login', field: 'email', type: 'email', placeholder: 'name@example.com' })}
      ${renderAuthInput({ id: 'login-password', label: 'Password', value: draft.password, scope: 'login', field: 'password', type: 'password', placeholder: 'Your password' })}
      <p class="signup-footnote">Demo login accepts any valid email and a password with at least 6 characters.</p>
    </div>

    <p id="login-error" class="form-error" role="alert"></p>
    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar([
    {
      id: 'login-submit-btn',
      className: 'btn btn-primary button button--primary button--lg button--block',
      attrs: { 'data-action': 'submit-login' },
      ariaLabel: 'Log in',
      label: 'Log in',
    },
    {
      className: 'btn btn-ghost btn-sm button button--ghost button--sm',
      attrs: { 'data-action': 'open-create-user-from-login' },
      ariaLabel: 'Create user',
      label: 'Create user',
    },
  ])}`;
}
