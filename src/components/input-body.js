class InputBody extends HTMLElement {
  static get observedAttributes() {
    return ["label", "name", "value", "placeholder"];
  }
  constructor() {
    super();
  }
  connectedCallback() {
    this.render();
  }
  attributeChangedCallback() {
    this.render();
  }
  render() {
    const label = this.getAttribute("label");
    const name = this.getAttribute("name");
    const placeholder = this.getAttribute("placeholder");

    this.innerHTML = `
       
    <label for="${label}" class="block mb-2 text-sm font-medium text-gray-900">Your ${label}</label>
    <textarea id="${label}" name="${name}" rows="4" class="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 " placeholder="${placeholder}"></textarea>

    `;
  }
}
customElements.define("input-body", InputBody);
