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
    <div class="screen-content signup-screen auth-screen auth-screen--figma">
      ${renderAuthHero({
        title: 'Edit your profile',
        subtitle: 'Update your profile details in one form.',
      })}

      <div class="signup-cards-wrap signup-step-panel auth-panel auth-line-panel">
        ${renderAuthInput({ id: 'signup-email', label: 'Email', value: draft.email, scope: 'signup', field: 'email', type: 'email', placeholder: 'name@example.com', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
        ${renderAuthInput({ id: 'signup-phone', label: 'Phone', value: draft.phone, scope: 'signup', field: 'phone', type: 'tel', placeholder: '+972-50-1234567', wrapperClass: 'signup-input-card', labelClass: 'signup-card-label', inputClass: 'signup-card-input' })}
        ${renderSignupChipGroup({ title: 'Gender', options: ['Female', 'Male', 'Non-binary', 'Prefer not to say'], field: 'gender', activeValue: draft.gender })}
        ${renderSignupChipGroup({ title: 'Age', options: ageOptions, field: 'age', activeValue: draft.age })}
        <p class="signup-footnote">Profile changes are saved immediately for this demo.</p>
      </div>

      <p id="signup-error" class="form-error" role="alert"></p>
      <div class="auth-actions">
        <button type="button" id="signup-submit-btn" class="btn btn-primary button button--primary button--lg button--block" data-action="submit-signup" aria-label="Save profile">
          Save profile
        </button>
      </div>
    </div>`;
  }

  return `
  ${headerHTML(true)}
  <div class="screen-content signup-screen auth-screen auth-screen--figma">
    ${renderAuthHero({
      title: isEditMode ? 'Edit your profile' : 'Create your account',
      subtitle: isEditMode ? 'Update your saved profile details.' : (step === 1 ? 'We will save your favorites across devices.' : 'Just two quick picks and you are done.'),
      progress: renderSignupProgress(step),
    })}

    ${step === 1 ? `
    <div class="signup-cards-wrap signup-step-panel auth-panel auth-panel--compact auth-line-panel">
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

    <div class="auth-actions">
      ${step === 1 ? `
      <button type="button" id="signup-next-btn" class="btn btn-primary button button--primary button--lg button--block" data-action="signup-step-2" aria-label="Continue to profile details">
        Continue
      </button>` : `
      <button type="button" id="signup-submit-btn" class="btn btn-primary button button--primary button--lg button--block" data-action="submit-signup" aria-label="${isEditMode ? 'Save profile' : 'Complete registration'}">
        ${isEditMode ? 'Save profile' : 'Complete registration'}
      </button>
      <button type="button" class="auth-switch-link" data-action="set-signup-step" data-step="1" aria-label="Back to contact details">
        Back to details
      </button>`}
    </div>
  </div>`;
}
