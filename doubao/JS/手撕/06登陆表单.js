const storage = {
    local:{
        set(key,value){
            try {
                const data = JSON.stringify(value);
                localStorage.setItem(key,data);
            } catch (error) {
                console.error('error:',error);
            }
        },
        get(key, defaultValue = null) {
            try {
                const data = localStorage.getItem(key);
                return data ? JSON.parse(data) : defaultValue;
            } catch (error) {
                console.error('Local Storage is not supported:', error);
            }
        },
        remove(key){
            localStorage.removeItem(key);
        },
        clear(){
            localStorage.clear();
        }
    }
}

const phoneInput = document.getElementById('phone');
const phoneTip = document.getElementById('phone-tip');
const passwordInput = document.getElementById('password');
const passwordTip = document.getElementById('password-tip');
 
const loginForm = document.getElementById('login-form');
const rememberCheckbox = document.getElementById('remember');
const rstBtn = document.getElementById('reset-btn');
const loginBtn = document.getElementById('login-btn');

window.addEventListener('load',()=>{
    const savedUser = storage.local.get('savedUser');
    if(savedUser){
        phoneInput.value = savedUser.phone;
        passwordInput.value = savedUser.password;
        rememberCheckbox.checked = true;
    }
});

phoneInput.addEventListener('input',validatePhone);
passwordInput.addEventListener('input',validatePassword);

function validatePhone(){
    const phoneReg = /^1[3-9]\d{9}$/;
    const phone = phoneInput.value.trim();
    if(!phoneReg.test(phone)){
        phoneInput.classList.add('error');
        return false;
    }
    phoneInput.classList.remove('error');
    return true;
}

function validatePassword(){
    const password = passwordInput.value.trim();
    if(!password){
        passwordInput.classList.add('error');
        return false;
    }
    return true;
}
passwordInput.classList.remove('error');

let isSubmitting = false;
function debounceSubmit(fn,delay){
    return function(...args){
        if(isSubmitting) return;
        isSubmitting = true;
        loginBtn.disabled = true;
        loginBtn.textContent = '登陆中';
        fn.apply(this,args);
        setTimeout(() => {
            isSubmitting = false;
            loginBtn.disabled = false;
            loginBtn.textContent = '登录';
        }, delay);
    };
}

loginForm.addEventListener('submit',debounceSubmit(e=>{
    e.preventDefault();

    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    if(!isPhoneValid || !isPasswordValid){
        alert('请检查输入内容！');
        return;
    }

    const phone = phoneInput.value.trim();
    const password = passwordInput.value.trim();
    if(rememberCheckbox.checked){
        storage.local.set('savedUser',{phone,password});
    }else{
        storage.local.remove('savedUser');
    }

    console.log('登陆成功');
    alert('登录成功！');
},1000));

rstBtn.addEventListener('click',e=>{
    loginForm.reset();
    phoneTip.classList.remove('error');
    passwordTip.classList.remove('error');
});
