/* ============================================
   SCREEN – Sign Up / Edit Profile
   ============================================ */

function renderSignup() {
  const draft = state.signupDraft;
  const step = state.signupStep;
  const isEditMode = state.isRegistered && !state.pendingSaveProductId;
  const ageOptions = [
    { label: '13-17', value: 16 },
    { label: '18-24', value: 22 },
    { label: '25-34', value: 29 },
    { label: '35-44', value: 39 },
    { label: '45+', value: 48 },
  ];

  if (isEditMode) {
    return `
    ${headerHTML(true)}
    <div class="screen-content signup-screen" style="background:linear-gradient(180deg,#FFFFFF 0%,#FAFAFB 100%);padding:0 20px 20px;">
      <div class="signup-hero" style="padding:24px 0 18px;background:radial-gradient(circle at 88% 0%, rgba(232,40,26,.14), transparent 38%);">
        <div class="signup-hero-badge" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(232,40,26,.08);color:#E8281A;font-size:12px;font-weight:800;letter-spacing:.2px;margin-bottom:14px;">✨ Save Club</div>
        <h1 class="section-title" style="font-size:28px;line-height:1.05;font-weight:850;letter-spacing:-.9px;margin:0 0 8px;color:#0D0D0F;">Edit your profile</h1>
        <p class="section-subtitle" style="font-size:14px;line-height:1.45;color:#71717A;margin:0;max-width:310px;">
          Update your profile details in one form.
        </p>
      </div>

      <div class="signup-cards-wrap signup-step-panel" style="background:#fff;border:1px solid #E4E4E7;border-radius:24px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,0.09);display:flex;flex-direction:column;gap:12px;animation:signupStepIn 320ms cubic-bezier(.22,1,.36,1);">
        <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
          <label class="signup-card-label" for="signup-email" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Email</label>
          <input type="email" id="signup-email" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.email}" oninput="setSignupField('email', this.value)" placeholder="name@example.com" aria-label="Email">
        </div>
        <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
          <label class="signup-card-label" for="signup-phone" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Phone</label>
          <input type="tel" id="signup-phone" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.phone}" oninput="setSignupField('phone', this.value)" placeholder="+972-50-1234567" aria-label="Phone">
        </div>
        <div class="signup-select-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
          <p class="signup-card-title" style="font-size:13px;font-weight:800;color:#27272D;margin:0 0 10px;">Gender</p>
          <div class="signup-chip-row" style="display:flex;flex-wrap:wrap;gap:8px;">
            ${['Female', 'Male', 'Non-binary', 'Prefer not to say'].map(g => `
              <button class="signup-chip${draft.gender === g ? ' selected' : ''}" style="border:1.5px solid ${draft.gender === g ? '#E8281A' : '#D4D4D8'};background:${draft.gender === g ? '#E8281A' : '#fff'};color:${draft.gender === g ? '#fff' : '#27272D'};border-radius:999px;padding:10px 13px;font-size:12px;font-weight:700;box-shadow:${draft.gender === g ? '0 6px 16px rgba(232,40,26,.28)' : 'none'};transform:${draft.gender === g ? 'translateY(-1px)' : 'none'};" onclick="setSignupField('gender', '${g}')" aria-pressed="${draft.gender === g}">
                ${g}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="signup-select-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
          <p class="signup-card-title" style="font-size:13px;font-weight:800;color:#27272D;margin:0 0 10px;">Age</p>
          <div class="signup-chip-row" style="display:flex;flex-wrap:wrap;gap:8px;">
            ${ageOptions.map(a => `
              <button class="signup-chip${Number(draft.age) === a.value ? ' selected' : ''}" style="border:1.5px solid ${Number(draft.age) === a.value ? '#E8281A' : '#D4D4D8'};background:${Number(draft.age) === a.value ? '#E8281A' : '#fff'};color:${Number(draft.age) === a.value ? '#fff' : '#27272D'};border-radius:999px;padding:10px 13px;font-size:12px;font-weight:700;box-shadow:${Number(draft.age) === a.value ? '0 6px 16px rgba(232,40,26,.28)' : 'none'};transform:${Number(draft.age) === a.value ? 'translateY(-1px)' : 'none'};" onclick="setSignupField('age', '${a.value}')" aria-pressed="${Number(draft.age) === a.value}">
                ${a.label}
              </button>
            `).join('')}
          </div>
        </div>
        <p class="signup-footnote" style="font-size:12px;color:#71717A;text-align:center;margin:4px 4px 0;">Profile changes are saved immediately for this demo.</p>
      </div>

      <p id="signup-error" style="display:none;color:var(--save-red);font-size:13px;margin:8px 20px 0;" role="alert"></p>
      <div class="gap-spacer"></div>
    </div>

    <div class="bottom-bar">
      <button class="btn btn-primary" id="signup-submit-btn" onclick="submitSignup()" aria-label="Save profile">
        Save profile
      </button>
    </div>`;
  }

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen" style="background:linear-gradient(180deg,#FFFFFF 0%,#FAFAFB 100%);padding:0 20px 20px;">
    <div class="signup-hero" style="padding:24px 0 18px;background:radial-gradient(circle at 88% 0%, rgba(232,40,26,.14), transparent 38%);">
      <div class="signup-hero-badge" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(232,40,26,.08);color:#E8281A;font-size:12px;font-weight:800;letter-spacing:.2px;margin-bottom:14px;">✨ Save Club</div>
      <h1 class="section-title" style="font-size:28px;line-height:1.05;font-weight:850;letter-spacing:-.9px;margin:0 0 8px;color:#0D0D0F;">${isEditMode ? 'Edit your profile' : 'Create your account'}</h1>
      <p class="section-subtitle" style="font-size:14px;line-height:1.45;color:#71717A;margin:0;max-width:310px;">
        ${isEditMode ? 'Update your saved profile details.' : (step === 1 ? 'We will save your favorites across devices.' : 'Just two quick picks and you are done.')}
      </p>
      <div class="signup-progress" style="display:flex;align-items:center;gap:8px;margin-top:18px;margin-bottom:8px;">
        <span class="signup-progress-dot${step === 1 ? ' active' : ' done'}" style="width:10px;height:10px;border-radius:50%;background:#E8281A;box-shadow:${step === 1 ? '0 0 0 5px rgba(232,40,26,.10)' : 'none'};"></span>
        <span class="signup-progress-line${step === 2 ? ' active' : ''}" style="height:3px;flex:1;border-radius:999px;background:${step === 2 ? 'linear-gradient(90deg,#E8281A,#FF4B3A)' : '#E4E4E7'};"></span>
        <span class="signup-progress-dot${step === 2 ? ' active' : ''}" style="width:10px;height:10px;border-radius:50%;background:${step === 2 ? '#E8281A' : '#D4D4D8'};box-shadow:${step === 2 ? '0 0 0 5px rgba(232,40,26,.10)' : 'none'};"></span>
      </div>
      <p class="signup-step-label" style="font-size:12px;font-weight:800;letter-spacing:.2px;color:#71717A;margin:0;">${step === 1 ? 'Step 1 of 2 · Contact' : 'Step 2 of 2 · Personalize'}</p>
    </div>

    ${step === 1 ? `
    <div class="signup-cards-wrap signup-step-panel" style="background:#fff;border:1px solid #E4E4E7;border-radius:24px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,0.09);display:flex;flex-direction:column;gap:10px;animation:signupStepIn 320ms cubic-bezier(.22,1,.36,1);">
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="signup-email" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Email</label>
        <input type="email" id="signup-email" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.email}" oninput="setSignupField('email', this.value)" placeholder="name@example.com" aria-label="Email">
      </div>
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="signup-phone" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Phone</label>
        <input type="tel" id="signup-phone" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.phone}" oninput="setSignupField('phone', this.value)" placeholder="+972-50-1234567" aria-label="Phone">
      </div>
      <div class="signup-input-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <label class="signup-card-label" for="signup-password" style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:#71717A;margin-bottom:6px;">Password</label>
        <input type="password" id="signup-password" class="signup-card-input" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-weight:600;color:#0D0D0F;" value="${draft.password}" oninput="setSignupField('password', this.value)" placeholder="At least 6 characters" aria-label="Password">
      </div>
      <p class="signup-footnote" style="font-size:12px;color:#71717A;text-align:center;margin:6px 4px 0;">Your details stay private and are never shared.</p>
    </div>
    ` : `
    <div class="signup-cards-wrap signup-step-panel" style="background:#fff;border:1px solid #E4E4E7;border-radius:24px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,0.09);display:flex;flex-direction:column;gap:12px;animation:signupStepIn 320ms cubic-bezier(.22,1,.36,1);">
      <div class="signup-select-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <p class="signup-card-title" style="font-size:13px;font-weight:800;color:#27272D;margin:0 0 10px;">Gender</p>
        <div class="signup-chip-row" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${['Female', 'Male', 'Non-binary', 'Prefer not to say'].map(g => `
            <button class="signup-chip${draft.gender === g ? ' selected' : ''}" style="border:1.5px solid ${draft.gender === g ? '#E8281A' : '#D4D4D8'};background:${draft.gender === g ? '#E8281A' : '#fff'};color:${draft.gender === g ? '#fff' : '#27272D'};border-radius:999px;padding:10px 13px;font-size:12px;font-weight:700;box-shadow:${draft.gender === g ? '0 6px 16px rgba(232,40,26,.28)' : 'none'};transform:${draft.gender === g ? 'translateY(-1px)' : 'none'};" onclick="setSignupField('gender', '${g}')" aria-pressed="${draft.gender === g}">
              ${g}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="signup-select-card" style="background:linear-gradient(180deg,#FFF 0%,#FCFCFD 100%);border:1px solid #E4E4E7;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,0.04);">
        <p class="signup-card-title" style="font-size:13px;font-weight:800;color:#27272D;margin:0 0 10px;">Age</p>
        <div class="signup-chip-row" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${ageOptions.map(a => `
            <button class="signup-chip${Number(draft.age) === a.value ? ' selected' : ''}" style="border:1.5px solid ${Number(draft.age) === a.value ? '#E8281A' : '#D4D4D8'};background:${Number(draft.age) === a.value ? '#E8281A' : '#fff'};color:${Number(draft.age) === a.value ? '#fff' : '#27272D'};border-radius:999px;padding:10px 13px;font-size:12px;font-weight:700;box-shadow:${Number(draft.age) === a.value ? '0 6px 16px rgba(232,40,26,.28)' : 'none'};transform:${Number(draft.age) === a.value ? 'translateY(-1px)' : 'none'};" onclick="setSignupField('age', '${a.value}')" aria-pressed="${Number(draft.age) === a.value}">
              ${a.label}
            </button>
          `).join('')}
        </div>
      </div>
      <p class="signup-footnote" style="font-size:12px;color:#71717A;text-align:center;margin:4px 4px 0;">You can change these preferences later in profile settings.</p>
    </div>
    `}

      <p id="signup-error" style="display:none;color:var(--save-red);font-size:13px;margin:8px 20px 0;" role="alert"></p>

    <div class="gap-spacer"></div>
  </div>

  <div class="bottom-bar">
    ${step === 1 ? `
    <button class="btn btn-primary" id="signup-next-btn" onclick="goSignupStep2()" aria-label="Continue to profile details">
      Continue
    </button>` : `
    <button class="btn btn-primary" id="signup-submit-btn" onclick="submitSignup()" aria-label="${isEditMode ? 'Save profile' : 'Complete registration'}">
      ${isEditMode ? 'Save profile' : 'Complete registration'}
    </button>
    <button class="btn btn-ghost btn-sm" onclick="setSignupStep(1)" aria-label="Back to contact details">
      Back to details
    </button>
    `}
  </div>`;
}
