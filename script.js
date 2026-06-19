(function(){

  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');

  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');

  const toggle = document.getElementById('togglePass');
  const toast = document.getElementById('toast');

  // Validate email
  function validEmail(v){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  // Show password
  toggle.addEventListener('click', ()=>{

    if(password.type === 'password'){

      password.type = 'text';
      toggle.textContent = 'Hide';

    }else{

      password.type = 'password';
      toggle.textContent = 'Show';
    }

  });

  // Login
  form.addEventListener('submit', function(e){

    e.preventDefault();

    emailError.textContent = '';
    passwordError.textContent = '';

    let ok = true;

    // Email check
    if(!validEmail(email.value.trim())){

      emailError.textContent =
        'Enter a valid email';

      ok = false;
    }

    // Password check
    if(password.value.trim().length < 8){

      passwordError.textContent =
        'Password must be at least 8 characters';

      ok = false;
    }

    if(!ok) return;

    // Success
    toast.hidden = false;
    toast.textContent = 'Login successful';

    // Redirect
    setTimeout(()=>{

      window.location.href =
        'dashboard.html';

    }, 1500);

  });

})();