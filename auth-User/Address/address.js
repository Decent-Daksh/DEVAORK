async function submitAddress(event) {
  event.preventDefault();
  const token = localStorage.getItem("devaork-authtoken");

  const country = document.getElementById("country").value;
  const state = document.getElementById("state").value;
  const city = document.getElementById("town-city").value;
  const postalCode = document.getElementById("pincode").value;
  const fullname = document.getElementById("name").value;
  const mobileNumber = document.getElementById("mobile-number").value;
  const street = document.getElementById("area-village").value;
  const landmark = document.getElementById("landmark").value;
  const label = document.getElementById("flat-house-building").value;
  try {
    const response = await fetch("http://localhost:5000/api/auth/addNewAddress", {
      method: "POST",
      headers: {
        "Content-Type":"application/json",
        "auth-token": token,
      },
      body: JSON.stringify({
        country,
        state,
        city,
        postalCode,
        fullname,
        mobileNumber,
        street,
        landmark,
        label,
      }),
    });

    if (response.ok) {
      alert(`Address added successfully, ${response}`);
    } else {
      alert(`Try again, ${response}`);
    }
  } catch (error) {
    console.error("Error:", error);
    window.location.href = "/login";
  }
}

function addNewAddress(){
  let addAddress = document.getElementById('addAddress').style.display;
  document.getElementById('addAddress').style.display = (addAddress == 'none')?'block':'none';
}

// changing display state of editAddress form 
function editAddress(addressId){
  let editAddress = document.getElementById('editAddress').style.display;
  document.getElementById('editAddress').style.display = (editAddress === 'none')?'block':'none';
  document.getElementById("addressId").innerText = addressId;
}

async function updateAddress(event){
  event.preventDefault();
  // getting token form local storage
  const token = localStorage.getItem('devaork-authtoken');

  const addressId = document.getElementById("addressId").innerText;
  const country = document.getElementById("updatedCountry").value;
  const state = document.getElementById("updatedState").value;
  const city = document.getElementById("updatedCity").value;
  const postalCode = document.getElementById("updatedPostalCode").value;
  const fullname = document.getElementById("updatedName").value;
  const mobileNumber = document.getElementById("updatedMobileNumber").value;
  const street = document.getElementById("updatedStreet").value;
  const landmark = document.getElementById("updatedLandmark").value;
  const label = document.getElementById("updatedLabel").value;
  const isDefault = document.getElementById('checkbox').checked;
  console.log(isDefault)
  try {
    const response = await fetch("http://localhost:5000/api/auth/updateAddress", {
      method: "PUT",
      headers: {
        "Content-Type":"application/json",
        "auth-token": token,
      },
      body: JSON.stringify({
        addressId,
        country,
        state,
        city,
        postalCode,
        fullname,
        mobileNumber,
        street,
        landmark,
        label,
        isDefault,
      }),
    });

    if (response.ok) {
      alert('Address updated successfully');
    } else {
      alert('Try again');
    }
  } catch (error) {
    console.error("Error:", error);
    window.location.href = "/login";
  }
}