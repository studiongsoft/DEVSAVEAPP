/* ============================================
   SCREEN – Log In
   ============================================ */

function renderLogin() {
  const draft = state.loginDraft;

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen" style="background:linear-gradient(180deg,#FFFFFF 0%,#FAFAFB 100%);padding:0 20px 20px;">
    <div class="signup-hero" style="padding:24px 0 18px;background:radial-gradient(circle at 88% 0%, rgba(232,40,26,.14), transparent 38%);">
      <div class="signup-hero-badge" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(232,40,26,.08);color:#E8281A;font-size:12px;font-weight:800;letter-spacing:.2px;margin-bottom:14px;">Save Account</div>
      <h1 class="section-title" style="font-size:28px;line-height:1.05;font-weight:850;letter-spacing:-.9px;margin:0 0 8px;color:#0D0D0F;">Log in</h1>
      <p class="section-subtitle" style="font-size:14px;line-height:1.45;color:#71717A;margin:0;max-width:310px;">
        Enter your email and password to see your profile, favorites, and saved items.
      </p>
    </div>

    <div class="signup-cards-wrap signup-step-panel" style="background:#fff;border:1px solid #E4E4E7;border-radius:24px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,0.09);display:flex;flex-direction:column;gap:10px;animation:signupStepIn 320ms cubic-bezier(.22,1,.36,1);">
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="login-email" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Email</label>
        <input type="email" id="login-email" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.email}" oninput="setLoginField('email', this.value)" placeholder="name@example.com" aria-label="Email">
      </div>
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="login-password" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Password</label>
        <input type="password" id="login-password" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.password}" oninput="setLoginField('password', this.value)" placeholder="Your password" aria-label="Password">
      </div>
      <p class="signup-footnote" style="font-size:12px;color:#71717A;text-align:center;margin:6px 4px 0;">Demo login accepts any valid email and a password with at least 6 characters.</p>
    </div>

    <p id="login-error" style="display:none;color:var(--save-red);font-size:13px;margin:8px 20px 0;" role="alert"></p>
    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    <button class="btn btn-primary" id="login-submit-btn" onclick="submitLogin()" aria-label="Log in">
      Log in
    </button>
    <button class="btn btn-ghost btn-sm" onclick="openCreateUserFromLogin()" aria-label="Create user">
      Create user
    </button>
  </div>`;
}
