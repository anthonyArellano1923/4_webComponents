class ImageContainer extends HTMLElement {
  constructor() {
    super()
    this._styles = document.createElement('style')
    this._figure = document.createElement('figure')
    this._image = document.createElement('img')

    this._root = this.attachShadow( {mode: 'open'} )

    this._figure.append(this._image)
    this._root.append(this._styles, this._figure)

    this._src = ''
    this._alt = ''
  }
  set imageData({ src, alt }) {
    this._src = src
    this._alt = alt
    this._render()
  }
  _render() {
    if (this._image) {
      if (this._src) this._image.src = this._src
      if (this._alt) this._image.alt = this._alt
    }
  }
  connectedCallback() {
    this._styles.textContent = `
    :host {
      display: block;
      width: 100%;
      max-width: 320px; /* ancho típico de tarjeta en mobile */
      margin: 0 auto;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      background: #ffffff;
    }
    figure {
      margin: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f9f9f9; /* fondo neutro detrás de la img */
    }
    img {
      display: block;
      width: 100%;
      height: auto;
      object-fit: cover;
    }
    `
    this._render();
  }
}

customElements.define('image-container', ImageContainer)
export default ImageContainer