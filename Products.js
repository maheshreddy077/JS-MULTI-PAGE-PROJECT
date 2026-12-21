let cards = document.getElementsByClassName("cards")[0];

let task = async () => {
  try {
    let data = await fetch("https://fakestoreapi.com/products");
    let res = await data.json();

    res.map((e, i) => {
      let { title, price, description, category, image } = e;

      cards.innerHTML += ` <div class="card">
    <h1>${i + 1}</h1>
    <h3>${title}</h3>
    <h3>${category}</h3>
    <img src=${image} alt="loadinggg">
    <h3>$${price}</h3>
    <p>${description}</p>
    </div>`;
    });
  } catch (error) {
    console.log("Something went wrong");
  }
};

task();
