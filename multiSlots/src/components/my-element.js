class MyElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
  }

  getStyles(){
    return `
      <style>
      h2 {
        color: red;
      }
      </style>
      `
  }

  getTemplate(){
      const template = document.createElement("template")
      template.innerHTML = `
          <section>
            <h2>
              <slot name="title">Default Title</slot>
            </h2>
            <div>
                <slot name="paragraph1">Default text1</slot>
                <slot name="paragraph2">Default text2</slot>
            </div>
          </section>
          ${this.getStyles()}
      `
      return template
  }

  render(){
      this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
  }

  connectedCallback() {
      this.render()
  }
}

customElements.define('my-element', MyElement)