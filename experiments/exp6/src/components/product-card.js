class ProductCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }
    static get observedAttributes() {
        return ['imagesrc', 'brand', 'productname', 'category', 'description', 'price'];
    }
    attributeChangedCallback(attribute, oldValue, newValue) {
        if (oldValue === newValue) return; // guard against no-op changes
        this.render();
    }
    getStyles() {
      return `
        :host {
          display: block;
        }
        /* Contenedor principal */
        .productCard {
          height: auto;
          min-width: 320px;
          max-width: 930px;
          display: flex;
          flex-direction: column;
          border-radius: 10px;
          background-color: rgb(237, 235, 235);
        }

        /* Contenedor de imagen */
        .productCard_imageContainer {
          width: 100%;
          min-height: 350px;
          height: auto;
          position: relative;
          background-color: rgb(75, 80, 232);
          border-top-left-radius: 10px;
          border-top-right-radius: 10px;
        }

        /* Imagen */
        .productCard_imageContainer img {
          margin: 0;
          padding: 0;
          width: 97%;
          height: auto;
          display: block;
          position: absolute;
          bottom: -75px;
          right: 15px;
        }

        /* Marca del producto */
        .productCard__brands {
          font-size: 44px;
          color: rgba(83, 83, 83, 0.412);
          margin: 0;
          padding: 20px 15px 0 15px;
          font-weight: 600;
        }

        /* Contenedor de descripción */
        .productCard__productDescription {
          padding: 20px 12px 0px;
          display: flex;
          flex-direction: column;
        }

        .productCard__Text {
          margin: 0;
          padding: 0;
        }

        .productCard__productDescription h2 {
          font-size: 32px;
          display: inline-block;
          margin-top: 20px;
          margin-bottom: 4px;
        }

        .productCard__category {
          font-size: 14px;
          color: rgb(83, 83, 83);
          margin: 0;
          padding: 0;
          font-weight: 500;
        }

        .productCard__productCTA {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .productCard__price {
          font-weight: bold;
          font-size: 24px;
          color: rgba(83, 83, 83, 0.52);
        }

        .productCard__addToCartButton {
          background-color: rgb(75, 80, 232);
          border: none;
          border-radius: 20px;
          color: white;
          font-size: 16px;
          padding: 10px 20px;
          cursor: pointer;
        }

        @media (min-width: 720px) {
          .productCard {
            flex-direction: row;
            height: 500px;
            margin: 0 auto;
          }

          .productCard__brands{
            font-size: 150px;
            padding: 30px 15px 0 15px;
          }

          .productCard_imageContainer {
            width: 50%;
            min-height: 100%;
            border-top-right-radius: 0;
            border-bottom-left-radius: 10px;
          }
          
          .productCard_imageContainer img {
              width: 147%;
              top: 38px;
              bottom: 0;
              z-index: 1;
              transform: rotate(-23deg);
              right: -66px;
            }


          .productCard__productDescription{
            width: 50%;
            padding: 52px;
            justify-content: space-between;
          }
          .productCard__productDescription p{
            padding-left: 10%;
          }

        }
      `
    }
    getTemplate() {
        const template = document.createElement('template');
        template.innerHTML = `
          <style>${this.getStyles()}</style>
          <article class="productCard">
            <div class="productCard_imageContainer">
              <p class="productCard__brands">${this.getAttribute('brand') || 'Nike'}</p>
              <img class="productCard__image" src="${this.getAttribute('imagesrc')}" alt="Product Image">
            </div>
            <div class="productCard__productDescription">
              <div class="productCard__Text">
                <h2>
                  ${this.getAttribute('productname') || 'Nike Zoom 2020'}
                  <span class="productCard__category">${this.getAttribute('category') || 'RUNNING COLLECTION'}</span>
                </h2>
                <p>
                  ${this.getAttribute('description') || 'Experience unparalleled comfort and performance with the Nike Zoom 2020, designed for runners who demand the best.'}
                </p>
              </div>

              <div class="productCard__productCTA">
                <span class="productCard__price">${this.getAttribute('price') || '$2500.00'}</span>
                <button class="productCard__addToCartButton">BUY NOW</button>
              </div>
            </div>
          </article>
        `
        return template;
      }
    render() {
      this.shadowRoot.innerHTML = '';
      this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true));
    }
    connectedCallback() {
      this.render();
    }
  }

customElements.define('product-card', ProductCard);
export default ProductCard;