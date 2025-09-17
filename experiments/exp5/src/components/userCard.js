import './basicButton.js'
class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  static get observedAttributes() {
    return ['username', 'userrole', 'avatarurl'];
  }
  attributeChangedCallback(attribute, oldValue, newValue) {
    if (oldValue === newValue) return; // guard against no-op changes
    this.render();
  }
  getStyles() {
    return `
      <style>
        :host{
          --card-background: #f0f0f0;
          --card-text-color: #333;
          --bio-text-color: #785556;
          --bio-font-size: 0.85rem;
          display: block;
          max-width: 400px;
          margin: 1rem auto;
          background: var(--card-background, #f0f0f0);
          color: var(--card-text-color, #333);
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          overflow: hidden;
        }
        article {
          display: flex;
          flex-direction: column; /* mobile-first: stack everything */
          align-items: center;
          padding: 1rem;
          text-align: center;
          gap: 0.75rem;
        }

        /* Avatar container */
        article > div:first-child {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
        }
        article > div:nth-child(2) {
          display: flex;
          gap: 0.5rem;
          flex-direction: column; 
          align-items: center;
        }

        h2 {
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0;
        }

        p {
          font-size: 0.9rem;
          margin: 0;
          color: inherit;
        }

        .avatar {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }      
        
        ::slotted([slot="bio"]) {
          font-size: var(--bio-font-size);
          color: var(--bio-text-color);
        } 

        @media (min-width: 600px) {
          article {
            flex-direction: row;
            text-align: left;
            align-items: center;
          }

          article > div:first-child {
            margin-right: 1rem;
          }

          h2 {
            font-size: 1.4rem;
          }


        }
      </style>
    `
  }
  getButton() {
    const button = document.createElement('basic-button')
    return button
  }
  getTemplate() {
    const template = document.createElement("template");
    template.innerHTML = ''
    template.innerHTML = `
      <article>
        <div class="image-container">
          <img class="avatar" src="${this.getAttribute('avatarurl')}" alt="User Avatar"/>
        </div>
        <div class="info">
          <h2>${this.getAttribute('username')}</h2>
          <p>Role: ${this.getAttribute('userrole')}</p>
          <slot name="bio"></slot>
          <slot name="button"></slot>
        </div>
      </article>
      ${this.getStyles()}
    `
    return template;
  }
  render() {
    this.shadowRoot.innerHTML = ''
    const fragment = this.getTemplate().content.cloneNode(true)
    const button = this.getButton()
    fragment.querySelector('slot[name="button"]').appendChild(button)
    this.shadowRoot.appendChild(fragment)
  }
}

customElements.define('user-card', UserCard)

export default UserCard