import './components/product-card.js'

const productCard = document.createElement('product-card')
productCard.setAttribute('img', '../src/assets/nike-blue.png')
productCard.setAttribute('title', 'Nike Zoom 2020')
productCard.setAttribute('collection', 'Running collection')
productCard.setAttribute('description', 'Estos zapatos deportivos son ideales para correr y hacer ejercicio. Con un diseño moderno y materiales de alta calidad, te brindan comodidad y estilo en cada paso.')
productCard.setAttribute('price', '$300.00')

document.body.appendChild(productCard)