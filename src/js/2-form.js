'use strict';

const form = document.querySelector('.feedback-form');
const emailInput = form.querySelector('input[name="email"]');
const messageInput = form.querySelector('textarea[name="message"]');

const formState = {
  email: '',
  message: '',
};

form.addEventListener('input', event => {
  const { name, value } = event.target;
  const trimmedValue = value.trim();
  formState[name] = trimmedValue;
  const formStateString = JSON.stringify(formState);
  localStorage.setItem('feedback-form-state', formStateString);
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }
  console.log(formState);
  localStorage.removeItem('feedback-form-state');
  form.reset();
  formState.email = '';
  formState.message = '';
});

const savedData = localStorage.getItem('feedback-form-state');
if (savedData) {
  const parsedFormState = JSON.parse(savedData);
  formState.email = parsedFormState.email || '';
  formState.message = parsedFormState.message || '';
  emailInput.value = formState.email;
  messageInput.value = formState.message;
}
