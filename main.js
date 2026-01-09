const row = document.querySelector(".row");
const filter = document.querySelector("#status-filter");
let products = [];

const getStatusText = (status) => {
  switch (status) {
    case "new":
      return "Новый";
    case "defective":
      return "Брак";
    case "frequently_sold":
      return "Часто продаваемый";
    default:
      return "";
  }
};

const renderProducts = (list) => {
  row.innerHTML = "";

  list.forEach((product) => {
    const div = document.createElement("div");
    div.className = "col-4";

    div.innerHTML = `
      <div class="card">
        <img src="${product.image}" alt="${product.title}" />
        <h4>${product.title}</h4>

        <span class="status status-${product.status}">
          ${getStatusText(product.status)}
        </span>

        <p>
          ${
            product.description.length > 30
              ? product.description.slice(0, 30) + "..."
              : product.description
          }
        </p>

        <b>${product.price} KGS</b>
      </div>
    `;

    row.appendChild(div);
  });
};

const getData = async () => {
  try {
    const res = await fetch("http://localhost:8000/products");
    products = await res.json();
    renderProducts(products);
  } catch (err) {
    console.error(err);
  }
};

filter.addEventListener("change", () => {
  const value = filter.value;

  if (value === "all") {
    renderProducts(products);
  } else {
    renderProducts(products.filter((p) => p.status === value));
  }
});

getData();
