class MyElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
  }
  static get observedAttributes() {
    return ['title', 'paragraph1', 'paragraph2', 'img']
  }

  attributeChangedCallback(attribute, oldValue, newValue) {
    if (oldValue === newValue) return; // guard against no-op changes
    // Simply trigger a re-render that reads from attributes.
    this.render();
  }
  getStyles(){
    return `
      <style>
      :host {
        --primary-color: tomato;
        --secondary-color: salmon;
        --heading-primary: 17px;
        --heading-secondary: 10px;
        margin:5px 2.5px;
        padding:5px;
        display: inline-block;
        width: 100%;
        min-width: 120px;
        max-width: 170px;
        border-radius: 15px;
      }
      section {
        padding: 5px;
        background: var(--primary-color);
        border-radius: 15px;
      }
      section div {
          background: var(--secondary-color);
          border-radius: 15px;
          padding: 5px;
      }
      section h1 {
          font-size: var(--heading-primary);
      }
      section div p {
          font-size: var(--heading-secondary);
      }
      </style>
      `
  }
  getTemplate(){
      const template = document.createElement("template")
      template.innerHTML = `
          <section>
            <h1>
              <slot name="title">''</slot>
            </h1>
            <div>
              <p>
                <slot name="paragraph1">''</slot>
              </p>
            </div>
          </section>
          ${this.getStyles()}
      `
      return template
  }
  render(){
      this.shadowRoot.innerHTML = ""
      this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
  }
  connectedCallback() {
      this.render()
  }
}

customElements.define('my-element', MyElement)

