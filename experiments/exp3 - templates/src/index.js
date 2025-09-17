
// Usa esta lógica para insertar el header y su contenido al DOM
// const header = document.createElement('app-header');
// header.update({ title: 'Título dinámico', subtitle: 'Subtítulo dinámico' });
// import './components/productsContainer.js'
// import './components/formContainer.js'

// const productsContainer = document.createElement('products-container');
// document.body.appendChild(productsContainer);

// const formContainer = document.createElement('form-container');
// document.body.appendChild(formContainer);

import './components/appMain.js'
import './components/appHeader.js'
import './components/appFooter.js'

const appHeader = document.createElement('app-header');
const appMain = document.createElement('app-main');
const appFooter = document.createElement('app-footer');
document.body.append(
  appHeader,
  appMain,
  appFooter
);
