const API_URL = "https://pixabay.com/api/",
  API_KEY = "15192209-e6f13d3f98a3c453afefa75b3";

const api = {
  getImages: async (query) => {
    try {
      const targetUrl = `${API_URL}?key=${API_KEY}&q=${query}`;
      const images = await axios.get(targetUrl);
      return images.data;
    } catch (error) {
      console.error(error);
    }
  },
};

// https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#custom_element_lifecycle_callbacks
class ImagePolyHTML extends HTMLElement {
  constructor() {
    super();
  }

  static observedAttributes = ["def"];

  attributeChangedCallback(name, oldVal, newVal) {
    if (name === "def") {
      const grid = document.querySelector(".grid");
      grid.innerHTML = `
            <div class="loader">
                <span>Loading...</span>
            </div>
        `;
      this.search().then();
    }
  }

  async search() {
    const currSearch = await api.getImages(this.getAttribute("def"));
    this.printResults(currSearch.hits);
  }

  printResults(images) {
    const classes = {
      1: "one",
      2: "two",
      3: "three",
      4: "four",
    };

    const grid = document.querySelector(".grid");
    grid.innerHTML = "";
    console.log(images);
    images.forEach(
      (img) =>
        (grid.innerHTML += `
            <div 
                class="${classes[Math.floor(Math.random() * (5 - 1) + 1)]}"
            >
                <img src="${img.largeImageURL}" alt="${img.tags}"/>
            </div>`),
    );
  }
}

if (!customElements.get("image-element")) {
  customElements.define("image-element", ImagePolyHTML);
}
