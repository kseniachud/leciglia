document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".auth__form");
    if (!form) return;

    const loginInput = form.querySelector("#login");
    const emailInput = form.querySelector("#email");
    const ageInput = form.querySelector("#age");
    const passwordInput = form.querySelector("#password");
    const passwordRepeatInput = form.querySelector("#password-repeat");
    const agreeInput = form.querySelector("#agree");
    
    const submitButton = form.querySelector(".auth__button");

    function checkLogin(value) {
        if (value === "") return "Введите логин.";
        if (value.length < 5 || value.length > 20) return "Логин должен быть от 5 до 20 символов.";
        
        const allowed = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_";
        for (let i = 0; i < value.length; i++) {
            if (allowed.includes(value[i]) === false) {
                return "Логин: только латинские буквы, цифры и подчёркивание.";
            }
        }
        return "";
    }

    function checkEmail(value) {
        if (value === "") return "Введите электронную почту.";
        if (value.length > 80) return "Электронная почта не должна превышать 80 символов.";
        if (value.includes(" ")) return "Почта не должна содержать пробелы.";

        const at = value.indexOf("@");
        const dot = value.lastIndexOf(".");
        
        if (at < 1 || dot < at + 2 || dot === value.length - 1) {
            return "Введите адрес в формате user@example.com.";
        }
        return "";
    }

    function checkAge(value) {
        if (value === "") return "Введите возраст.";
        const num = Number(value);
        if (Number.isInteger(num) === false) return "Возраст должен быть целым числом.";
        if (num < 13 || num > 100) return "Возраст должен быть от 13 до 100 лет.";
        return "";
    }

    function checkPassword(value) {
        if (value === "") return "Введите пароль.";
        if (value.length < 10 || value.length > 30) return "Пароль должен быть от 10 до 30 символов.";

        let hasLower = false;
        let hasDigit = false;
        const lower = "abcdefghijklmnopqrstuvwxyz";
        const digits = "0123456789";

        for (let i = 0; i < value.length; i++) {
            if (lower.includes(value[i])) hasLower = true;
            if (digits.includes(value[i])) hasDigit = true;
        }

        if (!hasLower) return "Пароль должен содержать хотя бы одну строчную латинскую букву.";
        if (!hasDigit) return "Пароль должен содержать хотя бы одну цифру.";
        return "";
    }

    function checkPasswordRepeat(value) {
        if (value === "") return "Повторите пароль.";
        if (value !== passwordInput.value) return "Пароли не совпадают.";
        return "";
    }

    function checkAgree() {
        if (agreeInput.checked === false) return "Необходимо согласие с условиями.";
        return "";
    }

    function showError(input, errorElement, errorText) {
        if (!errorElement) return;
        errorElement.textContent = errorText;
        
        if (input.type !== "checkbox") {
            if (errorText !== "") {
                input.classList.add("auth__input--invalid");
                input.classList.remove("auth__input--valid");
            } else if (input.value !== "") {
                input.classList.remove("auth__input--invalid");
                input.classList.add("auth__input--valid");
            } else {
                input.classList.remove("auth__input--invalid", "auth__input--valid");
            }
        } else {
            const label = input.closest(".auth__checkbox-label");
            if (label) {
                if (errorText !== "") label.classList.add("auth__checkbox-label--invalid");
                else label.classList.remove("auth__checkbox-label--invalid");
            }
        }
    }

    function validateLogin() {
        const err = checkLogin(loginInput.value);
        showError(loginInput, form.querySelector('[data-error-for="login"]'), err);
        return err === "";
    }

    function validateEmail() {
        const err = checkEmail(emailInput.value);
        showError(emailInput, form.querySelector('[data-error-for="email"]'), err);
        return err === "";
    }

    function validateAge() {
        const err = checkAge(ageInput.value);
        showError(ageInput, form.querySelector('[data-error-for="age"]'), err);
        return err === "";
    }

    function validatePassword() {
        const err = checkPassword(passwordInput.value);
        showError(passwordInput, form.querySelector('[data-error-for="password"]'), err);
        return err === "";
    }

    function validatePasswordRepeat() {
        const err = checkPasswordRepeat(passwordRepeatInput.value);
        showError(passwordRepeatInput, form.querySelector('[data-error-for="password-repeat"]'), err);
        return err === "";
    }

    function validateAgree() {
        const err = checkAgree();
        showError(agreeInput, form.querySelector('[data-error-for="agree"]'), err);
        return err === "";
    }

    function checkForm() {
        const isLoginOk = checkLogin(loginInput.value) === "";
        const isEmailOk = checkEmail(emailInput.value) === "";
        const isAgeOk = checkAge(ageInput.value) === "";
        const isPassOk = checkPassword(passwordInput.value) === "";
        const isPassRepOk = checkPasswordRepeat(passwordRepeatInput.value) === "";
        const isAgreeOk = checkAgree() === "";

        submitButton.disabled = !(isLoginOk && isEmailOk && isAgeOk && isPassOk && isPassRepOk && isAgreeOk);
    }

    loginInput.addEventListener("blur", validateLogin);
    loginInput.addEventListener("input", function() {
        validateLogin();
        checkForm();
    });

    emailInput.addEventListener("blur", validateEmail);
    emailInput.addEventListener("input", function() {
        validateEmail();
        checkForm();
    });

    ageInput.addEventListener("blur", validateAge);
    ageInput.addEventListener("input", function() {
        validateAge();
        checkForm();
    });

    passwordInput.addEventListener("blur", validatePassword);
    passwordInput.addEventListener("input", function() {
        validatePassword();
        if (passwordRepeatInput.value !== "") {
            validatePasswordRepeat(); 
        }
        checkForm();
    });

    passwordRepeatInput.addEventListener("blur", validatePasswordRepeat);
    passwordRepeatInput.addEventListener("input", function() {
        validatePasswordRepeat();
        checkForm();
    });

    agreeInput.addEventListener("change", function() {
        validateAgree();
        checkForm();
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const ok1 = validateLogin();
        const ok2 = validateEmail();
        const ok3 = validateAge();
        const ok4 = validatePassword();
        const ok5 = validatePasswordRepeat();
        const ok6 = validateAgree();

        if (!ok1 || !ok2 || !ok3 || !ok4 || !ok5 || !ok6) {
            return; 
        }

        alert("Все данные заполнены правильно. Форма готова к отправке.");
        
        form.reset();
        submitButton.disabled = true;
        
        loginInput.classList.remove("auth__input--valid", "auth__input--invalid");
        emailInput.classList.remove("auth__input--valid", "auth__input--invalid");
        ageInput.classList.remove("auth__input--valid", "auth__input--invalid");
        passwordInput.classList.remove("auth__input--valid", "auth__input--invalid");
        passwordRepeatInput.classList.remove("auth__input--valid", "auth__input--invalid");
        
        const agreeLabel = agreeInput.closest(".auth__checkbox-label");
        if (agreeLabel) {
            agreeLabel.classList.remove("auth__checkbox-label--invalid");
        }
    });

    checkForm();

});