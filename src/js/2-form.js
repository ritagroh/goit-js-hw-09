'use strict';

const form = document.querySelector('.feedback-form');
const emailInput = form.querySelector('input[name="email"]');
const messageInput = form.querySelector('textarea[name="message"]');

const formData = {
  email: '',
  message: '',
};

form.addEventListener('input', event => {
  const { name, value } = event.target;
  const trimmedValue = value.trim();
  formData[name] = trimmedValue;
  const formDataString = JSON.stringify(formData);
  localStorage.setItem('feedback-form-state', formDataString);
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }
  console.log(formData);
  localStorage.removeItem('feedback-form-state');
  form.reset();
  formData.email = '';
  formData.message = '';
});

const savedData = localStorage.getItem('feedback-form-state');
if (savedData) {
  const parsedFormData = JSON.parse(savedData);
  formData.email = parsedFormData.email || '';
  formData.message = parsedFormData.message || '';
  emailInput.value = formData.email;
  messageInput.value = formData.message;
}
