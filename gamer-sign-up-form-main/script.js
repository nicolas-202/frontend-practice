const toggleButton1 = document.getElementById('toggleButton1')
const toggleButton2 = document.getElementById('toggleButton2')
const passwordField = document.getElementById('passwordField')
const confirmPasswordField = document.getElementById('confirmPasswordField')


toggleButton1.addEventListener('click', ()=>{
    passwordField.type = passwordField.type === 'password' ? 'text' : 'password';
    toggleButton1.setAttribute('aria-label', passwordField.type === 'password' ? 'Show password' : 'Hide password')
    }
)

toggleButton2.addEventListener('click', ()=>{
    confirmPasswordField.type = confirmPasswordField.type === 'password' ? 'text' : 'password';
    toggleButton2.setAttribute('aria-label', confirmPasswordField.type === 'password' ? 'Show password' : 'Hide password')
    }
)