const toggleButton1 = document.getElementById('toggleButton1')
const toggleButton2 = document.getElementById('toggleButton2')
const passwordField = document.getElementById('passwordField')
const passwordHint = document.getElementById('password-hint')
const passwordError = document.getElementById('password-error')
const passwordErrorText = document.getElementById('password-error-text')
const confirmPasswordField = document.getElementById('confirmPasswordField')
const confirmPasswordError = document.getElementById('confirm-error')
const confirmPasswordErrorText = document.getElementById('confirm-error-text')
const progressBarContainer = document.getElementById('progressBarContainer')
const passwordStrongMessage = document.getElementById('passwordStrong')
const callsignField = document.getElementById('callsign')
const callsignHint = document.getElementById('callsign-hint')
const callsignError = document.getElementById('callsign-error')
const callsignErrorText = document.getElementById('callsignErrorText')
const emailField = document.getElementById('email')
const emailError = document.getElementById('email-error')
const emailErrorText = document.getElementById('email-error-text')
let confirmationFlag = false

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

passwordField.addEventListener('input', ()=>{
    let passwordLength = passwordField.value.length

    progressBarContainer.classList.remove('level-weak', 'level-fair', 'level-good', 'level-strong')

    if (passwordLength === 0){
        passwordStrongMessage.setAttribute('hidden', '')
    }else if (passwordLength < 8){
        progressBarContainer.classList.add('level-weak')
        passwordStrongMessage.textContent = 'weak'
        passwordStrongMessage.removeAttribute('hidden')
    }else{

        passwordStrongMessage.removeAttribute('hidden')

        let points = 1

        if(passwordLength >= 12){
            points += 1
        }
        if(/[a-z]/.test(passwordField.value) && /[A-Z]/.test(passwordField.value)){
            points += 1
        }
        if(/\d/.test(passwordField.value)){
            points += 1
        }
        if(/[^\sa-zA-Z0-9ñÑáéíóúÁÉÍÓÚüÜ]/.test(passwordField.value)){
            points += 1
        }

        points = Math.min(points, 4)

        switch(points){
            case 1:
                progressBarContainer.classList.add('level-weak')
                passwordStrongMessage.textContent = 'weak'
                break
            case 2:
                progressBarContainer.classList.add('level-fair')
                passwordStrongMessage.textContent = 'fair'
                break
            case 3:
                progressBarContainer.classList.add('level-good')
                passwordStrongMessage.textContent = 'good'
                break
            case 4:
                progressBarContainer.classList.add('level-strong')
                passwordStrongMessage.textContent = 'strong'
                break
        }
        }
    }
)

function setInvalid(field, fieldErrorText, fieldError, fieldHint, text){
    field.setAttribute('aria-invalid', 'true')
    field.classList.remove('is-valid')
    fieldErrorText.textContent = text
    fieldError.removeAttribute('hidden')
    if(fieldHint){
        fieldHint.setAttribute('hidden', '')
    }
}

function setValid(field, fieldError, fieldHint){
    field.setAttribute('aria-invalid', 'false')
    field.classList.add('is-valid')
    fieldError.setAttribute('hidden', '')
    if (fieldHint){
        fieldHint.removeAttribute('hidden')
    }
}

callsignField.addEventListener('input', ()=>{
        const callsignValue = callsignField.value.trim()
        if (callsignValue.length === 0){
            setInvalid(callsignField, callsignErrorText, callsignError, callsignHint, 'Enter a callsign')
        }else if(callsignValue.length < 3){
            setInvalid(callsignField, callsignErrorText, callsignError, callsignHint, 'Use at least 3 characters')
        }else if(callsignValue.length > 20){
            setInvalid(callsignField, callsignErrorText, callsignError, callsignHint, 'Use 20 characters or fewer')
        }else{
            if(/^[a-zA-Z0-9_-]+$/.test(callsignValue)){
                setValid(callsignField, callsignError, callsignHint)
            }else{
                setInvalid(callsignField, callsignErrorText, callsignError, callsignHint, 'Use letters, numbers, _ or - only')
            }
        }
    }
)

emailField.addEventListener('input', ()=>{
    if (emailField.validity.typeMismatch){
        setInvalid(emailField, emailErrorText, emailError, null, 'Enter a valid email, like you@example.com')
    }else if(emailField.value.length === 0){
        setInvalid(emailField, emailErrorText, emailError, null, 'Enter your email')
    }else{
        setValid(emailField, emailError, null)
    }
    }
)

function validateConfirmation(){
    let confirmPasswordLength = confirmPasswordField.value.length
    if(confirmPasswordLength === 0){
        setInvalid(confirmPasswordField,  confirmPasswordErrorText, confirmPasswordError, null, 'Confirm your password')
    }else if(confirmPasswordField.value !== passwordField.value){
        setInvalid(confirmPasswordField,  confirmPasswordErrorText, confirmPasswordError, null, "Passwords don't match")
    }else{
        setValid(confirmPasswordField, confirmPasswordError, null)
    }
}

passwordField.addEventListener('input', ()=>{
    let passwordLength = passwordField.value.length
    if(passwordLength === 0){
        setInvalid(passwordField, passwordErrorText, passwordError, passwordHint, 'Enter a password')
    }else if(passwordLength < 8){
        setInvalid(passwordField, passwordErrorText, passwordError, passwordHint, 'Use at least 8 characters')
    }else{
        setValid(passwordField, passwordError, passwordHint)
    }
    if(confirmationFlag){
        validateConfirmation()
    }
})

confirmPasswordField.addEventListener('input', ()=>{
    confirmationFlag = true
    validateConfirmation()
})