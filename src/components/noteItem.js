class noteItem extends HTMLElement {
  static get observedAttributes() {
    return ["title", "body"];
  }
  constructor() {
    super();
  }
  connectedCallback(){
    this.render();
  }
  attributeChangedCallback(){
    this.render();
  }
  render() {
    const title = this.getAttribute('title');
    const body = this.getAttribute('body');
    this.innerHTML = `
            <div class="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm ">
                <a href="#">
                    <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900">${title}</h5>
                </a>
                <p class="mb-3 font-normal text-gray-700 ">${body}</p>
            </div>
        `;
  }
}
customElements.define("note-item", noteItem);
