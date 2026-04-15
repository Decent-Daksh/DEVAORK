// closing form of update and add items
function closebtn(){
    document.getElementById('form-container').style.display='none';
    document.getElementById('additem').style.display='none';
}

// toggle btn for update inventory 
function ToggleEvent(e) {
    const updateInventoryBtn = document.getElementById('update_inventory');
    const submitProductIdBtn = document.getElementById('submit-productId');    
    const productIdField = document.getElementById('productId');
    if (updateInventoryBtn.style.display !== 'none') {
        updateInventoryBtn.style.display = 'none';
        submitProductIdBtn.style.display = 'flex';
        productIdField.style.display = 'flex';
    } else {
        updateInventoryBtn.style.display = 'flex';
        submitProductIdBtn.style.display = 'none';
        productIdField.style.display = 'none';
        document.getElementById('form-container').style.display = 'flex';
    }
}

//Add new items
function showAddItemDialogbtn() {
    const Additem = document.getElementById('additem');
    if (Additem.style.display === 'none') {
        Additem.style.display = 'block';
    } else {
        Additem.style.display = 'none';
    }
}


// Fetch the data from database by using GET:'http://localhost:5000/api/products/fetchallproducts'
// Fetch data from the API and populate the table
async function loadTableData() {
    try {
        const response = await fetch('http://localhost:5000/api/products/fetchallproducts');
        const products = await response.json();

        const tableBody = document.querySelector('#data_table tbody');
        tableBody.innerHTML = ''; // Clear existing data

        products.forEach((product, index) => {
            const row = `
                <tr>
                    <td class="s-number">${product._id}</td>
                    <td>${product.name}</td>
                    <td>${product.brand}</td>
                    <td>${product.category}</td>
                    <td>${product.total}</td>
                    <td>${product.stock}</td>
                    <td>${product.threshold}</td>
                    <td>${product.original_price}</td>
                    <td>${product.discount_price}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

// Load data when the page loads
window.onload = loadTableData;