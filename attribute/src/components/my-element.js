class MyElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.title = this.getAttribute('title') || 'Default Title'
    this.paragraph1 = this.getAttribute('paragraph1') || 'Default text1'
    this.paragraph2 = this.getAttribute('paragraph2') || 'Default text2'
    this.img = this.getAttribute('img') //'https://placeimg.com/200/200/animals'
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
            <h2>${this.title}
            </h2>
            <div>
                <p>${this.paragraph1}</p>
                <p>${this.paragraph2}</p>
                <img src="${this.img}" alt="Animals">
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

