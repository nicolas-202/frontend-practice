const toggleButton1 = document.getElementById('toggleButton1')
const toggleButton2 = document.getElementById('toggleButton2')
const passwordField = document.getElementById('passwordField')
const confirmPasswordField = document.getElementById('confirmPasswordField')
const progressBarContainer = document.getElementById('progressBarContainer')
const passwordStrongMessage = document.getElementById('passwordStrong')
const callsignField = document.getElementById('callsign')
const callsignHint = document.getElementById('callsign-hint')
const callsignError = document.getElementById('callsign-error')
const callsignErrorText = document.getElementById('callsignErrorText')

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
            console.log('+1 por + de 12 caracteres')
        }
        if(/[a-z]/.test(passwordField.value) && /[A-Z]/.test(passwordField.value)){
            points += 1
            console.log('+1 por Aa')
        }
        if(/\d/.test(passwordField.value)){
            points += 1
            console.log('+1 por numeros')
        }
        if(/[^\sa-zA-Z0-9ñÑáéíóúÁÉÍÓÚüÜ]/.test(passwordField.value)){
            points += 1
            console.log('+1 por simbolos')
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
        console.log(points)
        }
    }
)

function setInvalid(text){
    callsignField.setAttribute('aria-invalid', 'true')
    callsignField.classList.remove('is-valid')
    callsignErrorText.textContent = text
    callsignError.removeAttribute('hidden')
    callsignHint.setAttribute('hidden', '')
}

callsignField.addEventListener('input', ()=>{
        const callsignValue = callsignField.value.trim()
        if (callsignValue.length === 0){
            setInvalid('Enter a callsign')
        }else if(callsignValue.length < 3){
            setInvalid('Use at least 3 characters')
        }else if(callsignValue.length > 20){
            setInvalid('Use 20 characters or fewer')
        }else{
            if(/^[a-zA-Z0-9_-]+$/.test(callsignValue)){
                callsignField.setAttribute('aria-invalid', 'false')
                callsignField.classList.add('is-valid')
                callsignError.setAttribute('hidden', '')
                callsignHint.removeAttribute('hidden')
            }else{
                setInvalid('Use letters, numbers, _ or - only')
            }
        }
    }
)