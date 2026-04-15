async function showallproducts() {
  try {
    const fetchallproductsresponse = await fetch(
      "http://localhost:5000/api/products/fetchallproducts",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (fetchallproductsresponse.ok) {
      const result = await fetchallproductsresponse.json();

      const Product = result.products;

      Product.forEach((element) => {
        const discountPercentage = ((element.original_price - element.discount_price) /element.original_price) *100;
        const inStock = (element.stock > element.threshold)?'In Stock':'Out of Stock';
        document.getElementsByClassName("card-container")[0].innerHTML += `
          <div class="card">
            <img src="Product-Images/speakers/Rectangular 8 Ohm 0.7W Mini Speaker.jpeg" alt='${element.name}'>
            <div class="card-content">
            <h4>${element.name}</h4>
            <span class="price">
                <strong class="discounted_price">$${element.discount_price.toFixed(2)}</strong>
                <a class="original_price">M.R.P: <span>$${element.original_price.toFixed(2)}</span></a>
            </span>
            <div>
              <a class="discount_percentage">(${discountPercentage.toFixed(2)}% off)</a>
              <span class="stock">${inStock}</span>
            </div>
            <span class="rating">Rating: 4.5</span>
            <button id="${element._id}" class="product_btn" >Add to Cart</button>
            </div>
          </div>
        `;
      });
    }
  } catch (error) {
    alert("error");
  }
}

showallproducts();
let currentPage = 1;
async function searchProducts(e, page = 1){
  e.preventDefault();
  // getting product name from input field (search field value)
  const name = document.getElementById('search').value;
  document.getElementById('searchedProduct-container').innerHTML = '';
  document.getElementById('searchedProduct').style.display = 'none';
  document.getElementById('pagination').style.display = 'none';

  try{
    const response = await fetch(`http://localhost:5000/api/products/searchproducts?search=${name}&page=${page}`,
      {
        method:'GET',
        headers:{
          'Content-Type' : 'application/json',
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    console.log(response);

    if (result.products.length > 0) {
      document.getElementById('searchedProduct').style.display = 'block';

      result.products.forEach((element) => {
        const discountPercentage = ((element.original_price - element.discount_price) / element.original_price) * 100;
        const inStock = element.stock > element.threshold ? 'In Stock' : 'Out of Stock';
        document.getElementById('searchedProduct-container').innerHTML += `
          <div class="card">
            <img src="Product-Images/speakers/Rectangular 8 Ohm 0.7W Mini Speaker.jpeg" alt="${element.name}">
            <div class="card-content">
              <h4>${element.name}</h4>
              <span class="price">
                <strong class="discounted_price">$${element.discount_price.toFixed(2)}</strong>
                <a class="original_price">M.R.P: <span>$${element.original_price.toFixed(2)}</span></a>
              </span>
              <div>
                <a class="discount_percentage">(${discountPercentage.toFixed(2)}% off)</a>
                <span class="stock">${inStock}</span>
              </div>
              <span class="rating">Rating: ${element.rating}</span>
              <button onclick="addtocart(${element._id})" >Add to Cart</button>
            </div>
          </div>`;
      });

      // Show pagination
      const pagination = document.getElementById('pagination');
      pagination.style.display = 'block';
      pagination.innerHTML = `
        <button class="paginationbtn" onclick="searchProducts(event, ${result.currentPage - 1})" ${result.currentPage === 1 ? 'disabled' : ''}>&#10094;</button>
        <button class="paginationbtn" onclick="searchProducts(event, ${result.currentPage + 1})" ${result.currentPage === result.totalPages ? 'disabled' : ''}>&#10095;</button>
      `;
      pagination.style = `
        margin: 2em auto;
        display: flex;
        justify-content: space-between;
        align-items: start;
        padding: 0;
        width: 100%;
        .paginationbtn {
          cursor: pointer;
          font-weight: bolder;
          width: 3%;
          font-size: 2em;
          margin-top: 0.5em;
          color: rgb(0, 0, 0);
          border: none;
          background-color: transparent;
        }
      `;
      
    } else {
      document.getElementById('searchedProduct-container').innerHTML = '<p>No products found.</p>';
    }
  }catch (error) {
    console.error('Something went wrong:', error);
    alert('Something went wrong. Please try again.', error);
  }
}