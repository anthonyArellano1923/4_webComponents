class FooterElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })

  }

  _getTemplate() {
    const template = document.createElement('template')
    template.innerHTML = `
      <footer>
        <div>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">X</a>
        </div>
        <p>Esta página está diseñada para poner en prática mis conocimientos de web components. Sígueme para más!</p>
      </footer>
      ${this._getStyles()}
    `
    return template
  }

  _getStyles() {
    return `
    <style>
      :host {
        display: block;
        background: #f2f2f2;
        padding: 1.5rem 1rem;
        text-align: center;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }

      div {
        display: flex;
        justify-content: center;
        gap: 1.5rem;
        margin-bottom: 1rem;
      }

      a {
        color: #111;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.2s ease;
      }

      a:hover {
        color: #0a84ff;
      }

      p {
        margin: 0;
        font-size: 0.9rem;
        color: #666;
      }
    </style>
    `
  }
  _render() {
    this.shadowRoot.appendChild(
      this._getTemplate()
        .content.cloneNode(true))

  }
  connectedCallback() {
    this._render()
  }
}

customElements.define('app-footer', FooterElement)

export default FooterElement