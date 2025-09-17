import "./buyButton.js"

class DescriptionComponent extends HTMLElement {
  constructor() {
    super()
    this._styles = document.createElement('style')
    this._firstContainer = document.createElement('div')
    this._secondContainer = document.createElement('div')
    this._elementProductName = document.createElement('h3')
    this._elementProductPrice = document.createElement('p')
    this._elementProductDescription = document.createElement('p')
    this._buyButton = document.createElement('buy-button')
    this._buyButton.buttonContent = 'Comprar'

    this._firstContainer.append(this._elementProductName, this._elementProductPrice)
    this._secondContainer.append(this._elementProductDescription, this._buyButton)

    this._root = this.attachShadow({ mode: 'open' })
    this._root.append(this._styles, this._firstContainer, this._secondContainer)

    this._productName = ''
    this._productPrice = ''
    this._productDescription = ''
  }
  set productData({ name, price, description }) {
    this._productName = name
    this._productPrice = price
    this._productDescription = description
    this._render()
  }

  _render() {
    this._elementProductName.textContent = this._productName
    this._elementProductPrice.textContent = this._productPrice
    this._elementProductDescription.textContent = this._productDescription
  }

  connectedCallback() {
    this._styles.textContent = `
      :host {
        display: grid;
        gap: 8px;
        background: #ffffff;
        color: #111111;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        padding: 12px 14px;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }

      /* primer contenedor: nombre y precio en fila, extremos opuestos */
      div:first-child {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      /* segundo contenedor: descripción arriba, botón abajo */
      div:nth-child(2) {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      h3 {
        margin: 0;
        font-size: 1rem;
        font-weight: 700;
        letter-spacing: -0.2px;
      }

      p {
        margin: 0;
        font-size: 0.9rem;
        line-height: 1.4;
        color: #444;
      }

      /* precio destacado */
      div:first-child p {
        font-weight: 700;
        color: #0a84ff;
      }

    `
    this._render()
  }
}

customElements.define('description-component', DescriptionComponent)

export default DescriptionComponent