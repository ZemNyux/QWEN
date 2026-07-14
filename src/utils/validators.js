import { VALIDATION } from './constants';

export const validateEmail = (email) => {
    if (!email || email.trim().length === 0) {
        return { valid: false, message: 'Email обязателен' };
    }
    if (!VALIDATION.EMAIL_REGEX.test(email)) {
        return { valid: false, message: 'Неверный формат email' };
    }
    return { valid: true, message: '' };
};

export const validatePhone = (phone) => {
    if (!phone || phone.trim().length === 0) {
        return { valid: false, message: 'Телефон обязателен' };
    }
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) {
        return { valid: false, message: 'Слишком короткий номер' };
    }
    if (!VALIDATION.PHONE_REGEX.test(phone)) {
        return { valid: false, message: 'Неверный формат телефона' };
    }
    return { valid: true, message: '' };
};

export const validatePassword = (password) => {
    if (!password || password.length === 0) {
        return { valid: false, message: 'Пароль обязателен' };
    }
    if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
        return {
            valid: false,
            message: `Минимум ${VALIDATION.PASSWORD_MIN_LENGTH} символов`
        };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Должна быть заглавная буква' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Должна быть строчная буква' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Должна быть цифра' };
    }
    return { valid: true, message: '' };
};

export const validateRequired = (value, fieldName = 'Поле') => {
    if (!value || (typeof value === 'string' && value.trim().length === 0)) {
        return { valid: false, message: `${fieldName} обязательно` };
    }
    return { valid: true, message: '' };
};

export const validateMinLength = (value, minLength, fieldName = 'Поле') => {
    if (!value || value.length < minLength) {
        return {
            valid: false,
            message: `${fieldName} должно быть минимум ${minLength} символов`
        };
    }
    return { valid: true, message: '' };
};

export const validateMaxLength = (value, maxLength, fieldName = 'Поле') => {
    if (value && value.length > maxLength) {
        return {
            valid: false,
            message: `${fieldName} не должно превышать ${maxLength} символов`
        };
    }
    return { valid: true, message: '' };
};

export const validateNumber = (value, min, max, fieldName = 'Число') => {
    const num = Number(value);
    if (isNaN(num)) {
        return { valid: false, message: `${fieldName} должно быть числом` };
    }
    if (min !== undefined && num < min) {
        return { valid: false, message: `Минимум ${min}` };
    }
    if (max !== undefined && num > max) {
        return { valid: false, message: `Максимум ${max}` };
    }
    return { valid: true, message: '' };
};

export const validateCreditCard = (cardNumber) => {
    if (!cardNumber) {
        return { valid: false, message: 'Номер карты обязателен' };
    }

    const cleaned = cardNumber.replace(/\D/g, '');

    // Luhn algorithm
    let sum = 0;
    let shouldDouble = false;

    for (let i = cleaned.length - 1; i >= 0; i--) {
        let digit = parseInt(cleaned.charAt(i));
        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }

    if (sum % 10 !== 0) {
        return { valid: false, message: 'Неверный номер карты' };
    }

    return { valid: true, message: '' };
};

export default {
    validateEmail,
    validatePhone,
    validatePassword,
    validateRequired,
    validateMinLength,
    validateMaxLength,
    validateNumber,
    validateCreditCard
};