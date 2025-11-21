import { VALIDATION_RULES } from '../constants';

export const validatePhone = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length === VALIDATION_RULES.phoneMinLength;
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateName = (name) => {
  return name.trim().length >= VALIDATION_RULES.nameMinLength;
};

export const validateOTP = (otp) => {
  return otp.length === VALIDATION_RULES.otpLength && /^\d+$/.test(otp);
};

export const validatePassword = (password) => {
  return password.length >= VALIDATION_RULES.passwordMinLength;
};

export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length <= 10) {
    return cleaned;
  }
  return cleaned.slice(0, 10);
};

export const sanitizeInput = (input) => {
  return input.trim();
};
