class InputTitle extends HTMLElement {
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
        <div>
          <label
            for="${label}"
            class="block mb-2 text-sm font-medium text-gray-900 "
            >${label}</label
          >
          <input
            type="text"
            id="${label}"
            name="${name}"
            placeholder = "${placeholder}"
            class="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
    `;
  }
}
customElements.define("input-title", InputTitle);
