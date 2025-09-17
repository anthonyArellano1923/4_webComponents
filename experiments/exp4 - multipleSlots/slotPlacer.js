class MySlot extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open'})
  }

  _getStyles() {
    return `
    <style>
      :root {
        margin: 0 auto;
        background-color: red;
      }

      h1 {
        color: blueviolet;
        font-weight: bold;
      }
    
      p {
        color: green;
        text-align: center;
      }
    </style>
    `
  }

  _getTemplate() {
    const template = document.createElement('template')
    template.innerHTML = `
    <h1>
      <slot name="title">Default Title</slot>
    </h1>
    
    <p>
      <slot name="paragraph1">Default text1</slot>
      <slot name="paragraph2">Default text2</slot>
    </p>

    <h1>Otro título</h1>
    <p>Otro párrafo</p>
    ${this._getStyles()}
    `
    return template
  }
  _render() {
    this.shadowRoot.appendChild(this._getTemplate().content.cloneNode(true))
  }
  connectedCallback() {
    this._render()
  }
}

customElements.define('slot-placer', MySlot)

export default MySlot