class BasicButton extends HTMLElement {
  constructor() {
    super()
    this._root = this.attachShadow({ mode: 'open'})

    //Crea los elementos HTML
    this._style = document.createElement('style')
    this._button = document.createElement('button')

    //Añade al shadowDom los elementos <style>...</style> y el elemento <button></button> deseado.
    this._root.append(this._style, this._button)

    //Valores por defecto del botón.
    this._label = 'Button'
    this._textColor = '#111111'
    this._backgroundColor = '#FFFFFF'
  }

  connectedCallback() {
    //Método que dibuja el botón en el DOM.
    this._render()
  }

  set label(value) { this._label = String(value); this._render() }
  set textColor(value) { this._textColor = String(value); this._render() }
  set backgroundColor(value) { this._backgroundColor = String(value); this._render() }

  _render() {
    this._style.textContent = `
      :host { display: inline-block; }

      .btn {
        padding: 10px 14px;
        border-radius: 8px;
        border: 1px solid #D0D5DD;
        background: ${this._backgroundColor};
        color: ${this._textColor};
        font: 600 14px/1 system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        cursor: pointer;
      }

      .btn:focus { outline: none; box-shadow: 0 0 0 3px rgba(0,0,0,.08); }
    `
    this._button.textContent = this._label
    this._button.type = 'button';
    this._button.setAttribute('aria-label', this._label);
    this._button.className = 'btn'
  }
}

customElements.define('basic-button', BasicButton)
export default BasicButton