class AppHeader extends HTMLElement {
  constructor(){
    super()
    this._title = document.createElement('h1')
    this._subtitle = document.createElement('h2')
    this._style = document.createElement('style')

    this._root = this.attachShadow( {mode: 'open'} )
    this._root.append(this._style, this._title, this._subtitle)
  }

  _render() {
    this._title.textContent = 'Composed Sales website!'
    this._subtitle.textContent = 'Where every little web part is a wonderfull component!'
  }

  set headerData({ title, subtitle }) {
    this._headerTitle = title
    this._headerSubtitle = subtitle
    this._render()
  }

  connectedCallback() {
    this._style.textContent = `
      :host {
        display: block;
        background: linear-gradient(135deg, #0a84ff, #0066cc);
        color: #ffffff;
        text-align: center;
        padding: 1.5rem 1rem;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      }
      /* Título principal */
      h1 {
        margin: 0;
        font-size: 1.5rem;       /* Mobile first */
        font-weight: 700;
        letter-spacing: -0.5px;
      }
      /* Subtítulo */
      h2 {
        margin: 0.25rem 0 0;
        font-size: 1rem;
        font-weight: 400;
        opacity: 0.9;
      }
      /* Ajustes para pantallas más grandes */
      @media (min-width: 600px) {
        h1 {
          font-size: 2rem;
        }
        h2 {
          font-size: 1.25rem;
        }
      }
    `
    this._render()
    
  }
}

customElements.define('app-header', AppHeader)
export default AppHeader