class FormContainer extends HTMLElement {
  constructor(){
    super()
    this.attachShadow({ mode: 'open' })//Crea el shadow DOM del componente
  }
  _getTemplate() { //Pinta el esqueleto del componente
    const template = document.createElement('template')
    template.innerHTML = `
      <form action="#">
        <label for="nameInput">
          <span>Nombre:</span>
          <input 
            type="text" 
            name="name" 
            id="nameInput" 
            placeholder="Ej: Pedro Pérez" 
            required 
            autocomplete="name"
          />
        </label>

        <label for="emailInput">
          <span>Correo electrónico:</span>
          <input 
            type="email" 
            name="email" 
            id="emailInput" 
            placeholder="Ej: pedro.perez@email.com"
            required 
            autocomplete="email"
          />
        </label>

        <label for="cellphoneInput">
          <span>Teléfono celular:</span>
          <input 
            type="tel" 
            name="cellphone" 
            id="cellphoneInput" 
            placeholder="Ej: 987654321"
            required 
            autocomplete="tel"
          />
        </label>

        <input type="submit" value="Enviar" />
      </form>
      ${this._getStyles()}
    `
    return template
  }  
  _getStyles() { //Inserta los estilos del componente
    return `
    <style>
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
    </style>
    `
  }
  _render() {//Monta el componente en el DOM
    this.shadowRoot.appendChild(
      this._getTemplate()
      .content.cloneNode(true))
  }
  connectedCallback() {
    this._render()
  }
}

customElements.define('form-container', FormContainer)

export default FormContainer