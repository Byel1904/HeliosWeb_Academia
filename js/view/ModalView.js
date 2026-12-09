export class ModalView {
  constructor(modalId, focusInputId = null) {
    this.modal = document.getElementById(modalId);
    this.focusInput = focusInputId
      ? document.getElementById(focusInputId)
      : null;
  }

  abrir() {
    if (!this.modal) return;
    this.modal.classList.add('active');
    if (this.focusInput) this.focusInput.focus();
  }

  fechar(form = null, errorElement = null) {
    if (!this.modal) return;
    this.modal.classList.remove('active');
    if (form) form.reset();
    if (errorElement) errorElement.textContent = '';
  }

  static alternarVisibilidadeSenha(input, icon, usarInnerHTML = false) {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';

    if (usarInnerHTML) {
      icon.innerHTML = isPassword
        ? '<i class="fa-regular fa-eye-slash"></i>'
        : '<i class="fa-regular fa-eye"></i>';
    } else {
      icon.classList.toggle('fa-eye-slash', isPassword);
      icon.classList.toggle('fa-eye', !isPassword);
    }
  }
}
