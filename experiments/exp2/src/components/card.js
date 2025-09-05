// Para pasar datos a componente <image-container>:
// const img = document.createElement('image-container');
// img.imageData = { src: 'https://picsum.photos/300/200', alt: 'Hamburguesa clásica' };
// someCard.appendChild(img);

import './imageContainer.js'
import './descriptionComponent.js'

class Card extends HTMLElement {
  constructor() {
    super()
    this._cardImage = document.createElement('image-container')
    this._imageData = {src: '', alt: ''}
    this._productData = { name: '', price: '', description: '' }
    this._cardDescription = document.createElement('description-component')
    this._styles = document.createElement('style')

    this._root = this.attachShadow({ mode: 'open' })
    this._root.append(this._styles, this._cardImage, this._cardDescription)
  }
  set cardData({src, alt, name, price, description}) {
    this._imageData = { src, alt }
    this._productData = { name, price, description }
    this._render()
  }
  _getStyles() {
    return `
  :host {
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.08);
    overflow: hidden;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

    /* efecto hover */
  :host(:hover) {
    transform: translateY(-3px);
    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
  }

  /* bloque de imagen */
  image-container {
    inline-size: 100%;
    block-size: auto;
  }

  /* bloque de descripción */
  description-component {
    inline-size: 100%;
  }
    `
  }
  _render(){
    this._cardImage.imageData = this._imageData
    this._cardDescription.productData = this._productData
  }
  connectedCallback() {
    this._styles.textContent = this._getStyles()
    this._render()
  }
}

customElements.define('product-card', Card)
export default Card