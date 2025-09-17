import './components/product-card.js'

const productCard = document.createElement('product-card');
productCard.setAttribute('imagesrc', '../src/assets/nike-blue.png');
productCard.setAttribute('brand', 'Nike');
productCard.setAttribute('productname', 'Nike Zoom 2020');
productCard.setAttribute('category', 'RUNNING COLLECTION');
productCard.setAttribute('description', 'Experience unparalleled comfort and performance with the Nike Zoom 2020, designed for runners who demand the best.');
productCard.setAttribute('price', '$2500.00');

document.body.appendChild(productCard);