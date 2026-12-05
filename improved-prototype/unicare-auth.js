(() => {
  const role = document.body.dataset.unicareRole;
  const roleDetails = {
    student: {
      label: 'Student portal',
      description: 'Sign in to manage appointments, visit details and your account.',
      email: 'student.demo@unicare.example',
      password: 'StudentDemo2026',
      canSignUp: true
    },
    staff: {
      label: 'Staff workspace',
      description: 'Sign in to manage today’s patient flow and appointment exceptions.',
      email: 'staff.demo@unicare.example',
      password: 'StaffDemo2026',
      canSignUp: false
    },
    manager: {
      label: 'Manager dashboard',
      description: 'Sign in to review service performance and weekly appointment trends.',
      email: 'manager.demo@unicare.example',
      password: 'ManagerDemo2026',
      canSignUp: false
    }
  }[role];

  if (!roleDetails) return;

  const app = document.querySelector('.app, .staff-page, .manager-page');
  const sessionKey = `unicare:improved:session:${role}`;
  const profileKey = `unicare:improved:profile:${role}`;
  const isSignedIn = window.UniCareStorage.read(sessionKey, false) === true;
  const savedProfile = window.UniCareStorage.read(profileKey, null);
  if (role === 'student' && savedProfile) {
    const firstName = savedProfile.fullName.trim().split(/\s+/)[0];
    const greeting = app.querySelector('#homeScreen .title-row h1');
    const account = app.querySelector('.account');
    const profileName = app.querySelector('#profileScreen .appointment-name');
    if (greeting) greeting.textContent = `Good morning, ${firstName}`;
    if (account) account.textContent = savedProfile.initials;
    if (profileName) profileName.textContent = savedProfile.fullName;
  }
  const gate = document.createElement('section');
  gate.className = 'unicare-auth-gate';
  gate.setAttribute('role', 'dialog');
  gate.setAttribute('aria-modal', 'true');
  gate.setAttribute('aria-labelledby', 'authHeading');
  gate.innerHTML = `
    <div class="unicare-auth-card">
      <div class="unicare-auth-brand"><span class="unicare-auth-mark">+</span> UniCare</div>
      <p class="unicare-auth-role">${roleDetails.label}</p>
      <h1 id="authHeading">Welcome back</h1>
      <p class="unicare-auth-intro">${roleDetails.description}</p>
      <form class="unicare-auth-form" id="authForm">
        <div id="authNameField"></div>
        <label class="unicare-auth-field">Email address
          <input name="email" type="email" autocomplete="username" placeholder="you@example.com" required>
        </label>
        <label class="unicare-auth-field">Password
          <input name="password" type="password" autocomplete="current-password" minlength="8" placeholder="At least 8 characters" required>
        </label>
        <button class="unicare-auth-submit" type="submit">Sign in to demo</button>
      </form>
      ${roleDetails.canSignUp ? '<p class="unicare-auth-switch" id="authSwitch">New to UniCare? <button type="button">Create a student account</button></p>' : ''}
      <p class="unicare-auth-demo">Demo mode · Changes saved in this browser.</p>
    </div>`;
  document.body.append(gate);
  document.body.classList.add('auth-locked');
  if (app) app.inert = true;

  let signingUp = false;
  const form = gate.querySelector('#authForm');
  const heading = gate.querySelector('#authHeading');
  const nameField = gate.querySelector('#authNameField');
  const passwordInput = form.elements.password;
  const emailInput = form.elements.email;
  const switchButton = gate.querySelector('#authSwitch button');

  const renderMode = () => {
    heading.textContent = signingUp ? 'Create your account' : 'Welcome back';
    passwordInput.autocomplete = signingUp ? 'new-password' : 'current-password';
    passwordInput.placeholder = signingUp ? 'Create a password (8+ characters)' : 'At least 8 characters';
    form.querySelector('.unicare-auth-submit').textContent = signingUp ? 'Create demo account' : 'Sign in to demo';
    emailInput.value = signingUp ? '' : roleDetails.email;
    passwordInput.value = signingUp ? '' : roleDetails.password;
    nameField.innerHTML = signingUp
      ? '<label class="unicare-auth-field">Full name<input name="fullName" type="text" autocomplete="name" placeholder="Your name" required></label>'
      : '';
    if (switchButton) {
      switchButton.textContent = signingUp ? 'Sign in instead' : 'Create a student account';
      gate.querySelector('#authSwitch').firstChild.textContent = signingUp ? 'Already have an account? ' : 'New to UniCare? ';
    }
  };

  if (switchButton) {
    switchButton.addEventListener('click', () => {
      signingUp = !signingUp;
      renderMode();
      form.querySelector('input').focus();
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (signingUp && role === 'student') {
      const fullName = new FormData(form).get('fullName').toString().trim();
      const parts = fullName.split(/\s+/);
      const initials = parts.slice(0, 2).map(part => part[0]).join('').toUpperCase();
      window.UniCareStorage.write(profileKey, { fullName, initials, email: emailInput.value });
      const greeting = app.querySelector('#homeScreen .title-row h1');
      const account = app.querySelector('.account');
      const profileName = app.querySelector('#profileScreen .appointment-name');
      if (greeting) greeting.textContent = `Good morning, ${parts[0]}`;
      if (account) account.textContent = initials;
      if (profileName) profileName.textContent = fullName;
    }
    window.UniCareStorage.write(sessionKey, true);
    gate.hidden = true;
    document.body.classList.remove('auth-locked');
    if (app) app.inert = false;
    app.querySelector('.auth-signout')?.focus();
  });

  const signOut = document.createElement('button');
  signOut.type = 'button';
  signOut.className = 'auth-signout';
  signOut.textContent = 'Sign out';
  const headerActions = app.querySelector('.top-actions') || app.querySelector('.topbar');
  if (role === 'student') {
    headerActions?.insertBefore(signOut, app.querySelector('.account'));
  } else {
    headerActions?.append(signOut);
  }
  signOut.addEventListener('click', () => {
    signingUp = false;
    renderMode();
    gate.hidden = false;
    window.UniCareStorage.remove(sessionKey);
    document.body.classList.add('auth-locked');
    if (app) app.inert = true;
    form.querySelector('[name="email"]').focus();
  });

  renderMode();
  gate.hidden = isSignedIn;
  document.body.classList.toggle('auth-locked', !isSignedIn);
  if (app) app.inert = !isSignedIn;
  if (!isSignedIn) form.querySelector('[name="email"]').focus();
})();
