class BasicButton extends HTMLElement {
  constructor(){
    super()
    this.attachShadow({ mode:"open" })
  }
  getStyles() {
    return `
    <style>
      :host {
        --button-background-color: blueviolet;
        --button-text-size: 0.85rem;
        width: 70%;
        margin: 12px;
        display: block;
        border-radius: 10px;
        background: var(--button-background-color)
      }
      a {
        margin: 0 auto;
        display: block;
        padding: 0.75rem 1rem;
        text-align: center;
        color: white;
        text-decoration: none;
        font-weight: 600;}
      span {
        font-size: var(--button-text-size);
      }
    </style>
    `
  }
  getTemplate() {
    const template = document.createElement('template')
    template.innerHTML = `
      <a href="#">
        <span>Contact Me</span>
      </a>
      ${this.getStyles()}
    `
    return template
  }
  render() {
    this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
  }
  connectedCallback() {
    this.render()
  }
}

customElements.define('basic-button', BasicButton)

export default BasicButton