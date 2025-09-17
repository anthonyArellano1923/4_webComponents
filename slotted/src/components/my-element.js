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
        margin:5px 2.5px;
        padding:5px;
        display: inline-block;
        width: 100%;
        min-width: 150px;
        max-width: 200px;
        font-size: 15px;
        background: grey;
        border-radius: 15px;
      }
      :host(.blue) {
        background: blue;
      }
      :host([yellow]) {
        background: yellow;
      }
      :host([yellow]) h2 {
        color: darkorange;
      }
      :host([yellow]) p {
        color: green;
      }
      :host-context(article.card) {
        display: block;
        max-width: 97%;
      }

      ::slotted(span.text) {
        color: blueviolet;
        font-size: 20px;
      }
      </style>
      `
  }
  getTemplate(){
      const template = document.createElement("template")
      template.innerHTML = `
          <section>
            <h2>
              <slot name="title">''</slot>
            </h2>
            <div>
              <p><slot name="paragraph1">''</slot></p>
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

