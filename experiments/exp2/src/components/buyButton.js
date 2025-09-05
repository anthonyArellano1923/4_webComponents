class BuyButton extends HTMLElement{
  constructor() {
    super()
    this._button = document.createElement('button')
    this._styles = document.createElement('style')

    this._root = this.attachShadow({ mode: 'open' })
    this._root.append(this._styles, this._button)

    this._button.textContent = 'Buy'
  }
  set buttonContent(content) {
    this._button.textContent = content
    this._render()
  }
  _getStyles() {
    return `
      :host {
        display: inline-block;
      }

      button {
        padding: 12px 18px;
        border-radius: 8px;
        border: none;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        color: #fff;
        background: linear-gradient(135deg, #ff6a00, #ff3c00); /* Naranja → rojo, vibrante */
        box-shadow: 0 2px 8px rgba(0,0,0,0.12);
        transition: background 0.2s ease, transform 0.15s ease;
      }

      button:hover {
        background: linear-gradient(135deg, #ff7a1f, #ff5020);
        transform: translateY(-2px);
      }

      button:active {
        transform: translateY(0);
        box-shadow: 0 1px 4px rgba(0,0,0,0.16) inset;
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

customElements.define('buy-button', BuyButton)

export default BuyButton