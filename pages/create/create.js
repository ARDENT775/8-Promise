const form = document.querySelector("#create-form");

const createProduct = async () => {
  try {
    const formData = new FormData(form);

    const res = await fetch("http://localhost:8000/products", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Create error");

    window.location.href = "../../index.html";
  } catch (err) {
    console.error(err);
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  createProduct();
});
