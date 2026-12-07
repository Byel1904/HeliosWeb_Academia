const togglePassword = document.getElementById('togglePassword');
const loginPassword = document.getElementById('loginPassword');

if (togglePassword && loginPassword) {
  togglePassword.addEventListener('click', () => {
    const passwordVisible = loginPassword.type === 'text';

    loginPassword.type = passwordVisible ? 'password' : 'text';

    togglePassword.innerHTML = passwordVisible
      ? '<i class="fa-regular fa-eye"></i>'
      : '<i class="fa-regular fa-eye-slash"></i>';
  });
}
