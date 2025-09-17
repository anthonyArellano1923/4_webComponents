import './productsContainer.js'
import './formContainer.js'

class AppMain extends HTMLElement {
  constructor(){
      super()
      this._styles = document.createElement('style')
      this._root = this.attachShadow({ mode: 'open' })

      this._formContainer = document.createElement('div')
      this._formElement = document.createElement('form-container')
      this._formTitle = document.createElement('h2')
      this._formSubtitle = document.createElement('p')
      this._formContainer.append(
        this._formTitle,
        this._formSubtitle,
        this._formElement)

      this._productsContainer = document.createElement('div')
      this._productsArray = document.createElement('products-container')
      this._productsTitle = document.createElement('h2')
      this._productsSubtitle = document.createElement('p')
      this._productsContainer.append(
        this._productsTitle,
        this._productsSubtitle,
        this._productsArray
      )
      this._root.append(
        this._styles,
        this._productsContainer,
        this._formContainer
      )
  }
  _render() {
    this._formTitle.textContent = 'Contáctanos'
    this._formSubtitle.textContent = 'Rellena el formulario y nos pondremos en contacto contigo lo antes posible.'
    this._productsTitle.textContent = 'Nuestros productos'
    this._productsSubtitle.textContent = 'Mira todos los productos que tenemos para ofrecerte.'
    this._styles.textContent = this._getStyles()
  }
  _getStyles() {
    return `
    :host {
      display: block;
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    /* Sección de productos y formulario */
    div {
      margin-bottom: 3rem;
    }
    /* Títulos */
    h2 {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 0 0.5rem;
      text-align: center;
      color: #111;
    }
    /* Subtítulos */
    p {
      margin: 0 0 1.5rem;
      text-align: center;
      font-size: 1rem;
      color: #444;
      line-height: 1.4;
    }
    `
  }
  connectedCallback() {
    this._render()
  }
}

customElements.define('app-main', AppMain);

export default AppMain;