const id = 1163;
const productURL = "https://kea-alt-del.dk/t7/api/products/" + id;
const productContainer = document.querySelector("#productContainer");

function getData() {
  fetch(productURL).then((res) => res.json().then((data) => show(data)));
}

function show(data) {
  productContainer.innerHTML = `
    <div>
    <img src="https://kea-alt-del.dk/t7/images/webp/640/${id}.webp" alt="Produktbillede"> 
    </div>
    
    <div>
    <h2>${data.productdisplayname}</h2>
    <h3>${data.brandname} - ${data.gender}</h3>
    <p>Pris: ${data.price}</p>
    <p>Sæson: ${data.season}</p>
    <p>År: ${data.productionyear}</p>

         <p> På lager</p>
       <button class="kurv">
            <a href="product.html">Føj til kurv</a>
        </button>
    </div>
    `;
}

getData();
