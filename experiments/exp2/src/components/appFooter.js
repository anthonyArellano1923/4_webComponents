class FooterElement extends HTMLElement {
  constructor() {
    super()
    this._styles = document.createElement('style')
    this._root = this.attachShadow({ mode: 'open' })

    this._socialMediaContainer = document.createElement('div')

    this._instagramLink = document.createElement('a')
    this._facebookLink = document.createElement('a')
    this._xLink = document.createElement('a')
    this._socialMediaContainer.append(
      this._instagramLink,
      this._facebookLink,
      this._xLink
    )

    this._footerText = document.createElement('p')

    this._root.append(
      this._styles,
      this._socialMediaContainer,
      this._footerText)
  }

  _getStyles() {
    return `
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
    `
  }
  _render() {
    this._instagramLink.textContent = 'Instagram'
    this._instagramLink.href = 'https://www.instagram.com/'
    this._facebookLink.textContent = 'Facebook'
    this._facebookLink.href = 'https://www.facebook.com/'
    this._xLink.textContent = 'X'
    this._xLink.href = 'https://twitter.com/'
    this._footerText.textContent = 'Esta página está diseñada para poner en prática mis conocimientos de web components. Sígueme para más!'
    this._styles.textContent = this._getStyles();

  }
  connectedCallback() {
    this._render()
  }
}

customElements.define('app-footer', FooterElement)

export default FooterElement