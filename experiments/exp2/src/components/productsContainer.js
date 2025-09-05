import './card.js'

class ProductsContainer extends HTMLElement {
  constructor() {
    super();
    this._styles = document.createElement('style');
    this._productGrid = document.createElement('div');
    
    this._productGrid.classList.add('products-container');

    this._root = this.attachShadow({ mode: 'open' });
    this._root.append(this._styles, this._productGrid);

  }
  async fetchProducts() {
    try {
      const res = await fetch('../../public/products.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const products = await res.json();
      return Array.isArray(products) ? products : [];
    } catch (err) {
      console.error('[products-container] fetchProducts error:', err);
      return [];
    }
  }

  _getStyles() {
    return `
    :host {
  display: block;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
}

.products-container {
  display: grid;
  gap: 16px;
  grid-template-columns: 1fr; /* mobile: 1 columna */
}

@media (min-width: 600px) {
  .products-container {
    grid-template-columns: repeat(2, 1fr); /* tablet: 2 columnas */
  }
}

@media (min-width: 900px) {
  .products-container {
    grid-template-columns: repeat(3, 1fr); /* desktop: 3 columnas */
  }
}

@media (min-width: 1200px) {
  .products-container {
    grid-template-columns: repeat(4, 1fr); /* pantallas grandes: 4 columnas */
  }
}
    `
  }

  async _render() {
    const productsData = await this.fetchProducts();

    // Limpia el grid antes de renderizar
    this._productGrid.textContent = '';

    if (!Array.isArray(productsData) || productsData.length === 0) {
      this._productGrid.innerHTML = '<p>No hay productos disponibles.</p>';
      return;
    }

    productsData.forEach(product => {
      const productData = {
        src: product.imageUrl,
        alt: product.name,
        name: product.name,
        price: product.price,
        description: product.description
      };
      const productCard = document.createElement('product-card');
      productCard.cardData = productData;
      this._productGrid.appendChild(productCard);
    });
  }
  connectedCallback() {
    this._styles.textContent = this._getStyles();
    this._render();
  }


}

customElements.define('products-container', ProductsContainer);
export default ProductsContainer;