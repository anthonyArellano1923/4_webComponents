import BasicButton from "./basicButton.js";

class ButtonContainer extends HTMLElement {
  constructor() {
    super()
    this._root = this.attachShadow( {mode: 'open'} ) //Abriendo ShadowDOM

    this._container = document.createElement('div') //Contenedor
    this._styles = document.createElement('style') //Estilos

    this._root.append(this._styles, this._container)

  }
  connectedCallback() {
    this._styles.textContent = `
    :host
    .container{
      background-color: blueviolet;
      display: flex;
      justify-content: center;
      align-content: center;
      gap: 10px;
      padding: 20px;
      border-radius: 10px;
      margin: 45vh auto;
      max-width: 400px;
      height: auto;
    }
    `
    const button1 = document.createElement('basic-button')
    button1.label = "Aceptar"
    button1.textColor = "steelblue"
    button1.backgroundColor = "goldenrod"

    const button2 = document.createElement('basic-button')
    button2.label = "Rechazar"
    button2.textColor = "coral"
    button2.backgroundColor = "forestgreen"

    const button3 = document.createElement('basic-button')
    button3.label = "Pensar más"
    button3.textColor = "red"
    button3.backgroundColor = "yellowgreen"

    this._container.append(button1, button2, button3) 
    this._container.className = "container"
  }
}

customElements.define('button-container', ButtonContainer)
export default ButtonContainer
