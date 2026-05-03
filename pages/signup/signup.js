/* ============================================
   SCREEN – Sign Up / Edit Profile
   ============================================ */

function renderSignup() {
  const draft = state.signupDraft;
  const step = state.signupStep;
  const isEditMode = state.isRegistered;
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
    <div class="screen-content signup-screen auth-screen">
      ${renderAuthHero({
        badge: '✨ Save Club',
        title: 'Edit your profile',
        subtitle: 'Update your profile details in one form.',
      })}

      <div class="signup-cards-wrap signup-step-panel auth-panel">
        ${renderAuthInput({ id: 'signup-email', label: 'Email', value: draft.email, scope: 'signup', field: 'email', type: 'email', placeholder: 'name@example.com', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
        ${renderAuthInput({ id: 'signup-phone', label: 'Phone', value: draft.phone, scope: 'signup', field: 'phone', type: 'tel', placeholder: '+972-50-1234567', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
        ${renderSignupChipGroup({ title: 'Gender', options: ['Female', 'Male', 'Non-binary', 'Prefer not to say'], field: 'gender', activeValue: draft.gender })}
        ${renderSignupChipGroup({ title: 'Age', options: ageOptions, field: 'age', activeValue: draft.age })}
        <p class="signup-footnote">Profile changes are saved immediately for this demo.</p>
      </div>

      <p id="signup-error" class="form-error" role="alert"></p>
      <div class="gap-spacer"></div>
    </div>

    ${renderBottomBar([
      {
        id: 'signup-submit-btn',
        className: 'btn btn-primary button button--primary button--lg button--block',
        attrs: { 'data-action': 'submit-signup' },
        ariaLabel: 'Save profile',
        label: 'Save profile',
      },
    ])}`;
  }

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen auth-screen">
    ${renderAuthHero({
      badge: '✨ Save Club',
      title: isEditMode ? 'Edit your profile' : 'Create your account',
      subtitle: isEditMode ? 'Update your saved profile details.' : (step === 1 ? 'Use the same account to SAVE items from your cart.' : 'Just two quick picks and you are done.'),
      progress: renderSignupProgress(step),
    })}

    ${step === 1 ? `
    <div class="signup-cards-wrap signup-step-panel auth-panel auth-panel--compact">
      ${renderAuthInput({ id: 'signup-email', label: 'Email', value: draft.email, scope: 'signup', field: 'email', type: 'email', placeholder: 'name@example.com', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
      ${renderAuthInput({ id: 'signup-phone', label: 'Phone', value: draft.phone, scope: 'signup', field: 'phone', type: 'tel', placeholder: '+972-50-1234567', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
      ${renderAuthInput({ id: 'signup-password', label: 'Password', value: draft.password, scope: 'signup', field: 'password', type: 'password', placeholder: 'At least 6 characters', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
      <p class="signup-footnote">Your details stay private and are never shared.</p>
    </div>
    ` : `
    <div class="signup-cards-wrap signup-step-panel auth-panel">
      ${renderSignupChipGroup({ title: 'Gender', options: ['Female', 'Male', 'Non-binary', 'Prefer not to say'], field: 'gender', activeValue: draft.gender })}
      ${renderSignupChipGroup({ title: 'Age', options: ageOptions, field: 'age', activeValue: draft.age })}
      <p class="signup-footnote">You can change these preferences later in profile settings.</p>
    </div>
    `}

      <p id="signup-error" class="form-error" role="alert"></p>

    <div class="gap-spacer"></div>
  </div>

  ${renderBottomBar(step === 1 ? [
    {
      id: 'signup-next-btn',
      className: 'btn btn-primary button button--primary button--lg button--block',
      attrs: { 'data-action': 'signup-step-2' },
      ariaLabel: 'Continue to profile details',
      label: 'Continue',
    },
  ] : [
    {
      id: 'signup-submit-btn',
      className: 'btn btn-primary button button--primary button--lg button--block',
      attrs: { 'data-action': 'submit-signup' },
      ariaLabel: isEditMode ? 'Save profile' : 'Complete registration',
      label: isEditMode ? 'Save profile' : 'Complete registration',
    },
    {
      className: 'btn btn-ghost btn-sm button button--ghost button--sm',
      attrs: { 'data-action': 'set-signup-step', 'data-step': '1' },
      ariaLabel: 'Back to contact details',
      label: 'Back to details',
    },
  ])}`;
}
