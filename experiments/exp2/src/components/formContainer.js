class FormContainer extends HTMLElement {
  constructor(){
    super()
    this._form = document.createElement('form')
    this._styles = document.createElement('style')
    this._form.action = '#'
    // Name input
    this._nameLabel = document.createElement('label')
    this._nameSpan = document.createElement('span')
    this._nameSpan.textContent = 'Nombre:'
    this._nameInput = document.createElement('input')
    this._nameInput.type = 'text'
    this._nameInput.name = 'name'
    this._nameInput.required = true
    this._nameInput.id = 'nameInput'
    this._nameInput.placeholder = 'Ej: Pedro Pérez'
    this._nameInput.autocomplete = 'name'

    this._nameLabel.append(
      this._nameSpan,
      this._nameInput
    )

    // Email input
    this._emailLabel = document.createElement('label')
    this._emailSpan = document.createElement('span')
    this._emailSpan.textContent = 'Correo electrónico:'
    this._emailInput = document.createElement('input')
    this._emailInput.type = 'email'
    this._emailInput.name = 'email'
    this._emailInput.required = true
    this._emailInput.placeholder = 'Ej: pedro.perez@email.com'
    this._emailInput.id = 'emailInput'
    this._emailInput.autocomplete = 'email'

    this._emailLabel.append(
      this._emailSpan,
      this._emailInput
    )

    // Cellphone input
    this._cellphoneLabel = document.createElement('label')
    this._cellphoneSpan = document.createElement('span')
    this._cellphoneSpan.textContent = 'Teléfono celular:'
    this._cellphoneInput = document.createElement('input')
    this._cellphoneInput.type = 'tel'
    this._cellphoneInput.name = 'cellphone'
    this._cellphoneInput.required = true
    this._cellphoneInput.id = 'cellphoneInput'
    this._cellphoneInput.placeholder = 'Ej: 987654321'
    this._cellphoneInput.autocomplete = 'tel'

    this._cellphoneLabel.append(
      this._cellphoneSpan,
      this._cellphoneInput
    )

    this._submitInput = document.createElement('input')
    this._submitInput.type = 'submit'
    this._submitInput.value = 'Enviar'

    //Building form
    this._form.append(
      this._nameLabel,
      this._emailLabel,
      this._cellphoneLabel,
      this._submitInput
    )

    this._root = this.attachShadow({ mode: 'open' })
    this._root.append(this._styles, this._form)
  }
  _getStyles (){
    return `
    :host {
      display: block;
      max-width: 500px;
      margin: 2rem auto;
      padding: 1.5rem;
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.08);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 0.9rem;
      color: #111;
    }

    label span {
      font-weight: 600;
    }

    input[type="text"],
    input[type="email"],
    input[type="tel"] {
      padding: 10px 12px;
      border: 1px solid #ccc;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    input[type="text"]:focus,
    input[type="email"]:focus,
    input[type="tel"]:focus {
      border-color: #0a84ff;
      box-shadow: 0 0 0 2px rgba(10,132,255,0.2);
      outline: none;
    }

    ::placeholder {
      color: #888;
      font-size: 0.9rem;
    }

    /* Botón submit */
    input[type="submit"] {
      padding: 12px;
      border-radius: 8px;
      border: none;
      background: #0a84ff;
      color: #fff;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    input[type="submit"]:hover {
      background: #0066cc;
    }
    `
  }
  _render() {
    this._styles.textContent = this._getStyles()
  }
  connectedCallback() {
    this._render()
  }
}

customElements.define('form-container', FormContainer)

export default FormContainer