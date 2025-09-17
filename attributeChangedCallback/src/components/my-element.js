class MyElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
  }
  static get observedAttributes() {
    return ['title', 'paragraph1', 'paragraph2', 'img']
  }

  attributeChangedCallback(attribute, oldValue, newValue) {
    // if(attribute === 'title') this.title = newValue
    // if(attribute === 'paragraph1') this.paragraph1 = newValue
    // if(attribute === 'paragraph2') this.paragraph2 = newValue
    // if(attribute === 'img') this.img = newValue
    if (oldValue === newValue) return; // guard against no-op changes
    // Simply trigger a re-render that reads from attributes.
    this.render();
  }
  getStyles(){
    return `
      <style>
      :host {
        margin: 30px auto; 
        width: 90vw;
        display: block;
        padding: 30px;
        border: 1px solid #ccc;
        border-radius: 8px;
        background-color: #fff;
      }
      h2 {
        color: red;
      }
      img {
        width: 80%;
        align-self: center;
        height: auto;
        border-radius: 10px;
        object-fit: cover;
      }
      </style>
      `
  }
  getTemplate(){
      const template = document.createElement("template")
      template.innerHTML = `
          <section>
            <h2>${this.getAttribute('title') || 'Default Title'}
            </h2>
            <div>
                <p>${this.getAttribute('paragraph1') || 'Default text1'}</p>
                <p>${this.getAttribute('paragraph2') || 'Default text2'}</p>
                <img src="${this.getAttribute('img') || 'https://placeimg.com/200/200/animals'}" alt="Animals">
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

