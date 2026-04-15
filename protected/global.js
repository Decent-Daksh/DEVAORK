async function userdetails() {
  const token = localStorage.getItem("devaork-authtoken");
  try {
    const getuserResponse = await fetch(
      "http://localhost:5000/api/auth/getuser",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      }
    );

    const getuser = await getuserResponse.json();

    let name = 'Username';
    let city = 'Sasaram';
    let postalCode = '000000';
    let street = 'street';
    let country = 'India';
    let state = 'Bihar';

    // address module starts here 
    (getuser.addresses).forEach(element => {
      if(element.isDefault){
        name = element.name;
        city = element.city;
        postalCode = element.postalCode;
        street = element.street;
        country = element.country;
        state = element.state;
      }
    });
    const address = document.getElementById("address");
    address.innerHTML = `
      <span>Delivered to ${name}</span>
      <strong>${city} ${postalCode}</strong>
      `;

    const username = document.getElementById("username");
    username.innerText = `Hello, ${getuser.name}`;

    if (document.getElementById("added-addressess-container")) {
      const addressContiner = document.getElementById("added-addressess-container");

      getuser.addresses.forEach((element) => {
        const isDefault = (element.isDefault === true)?'checked':'disabled';
        const heading = (element.isDefault === true)?'I am Default':'Set as Default';
        addressContiner.innerHTML += `
        <div class="added-addresses" title=" double click to edit" ondblclick="editAddress('${element._id}')" >
          <h2><span> ${heading} </span><input type="radio" ${isDefault} class="default"></h2>
          <div id="addressId"></div>
          <div><strong>Country:</strong> <a class="country"> ${element.country} </a> </div>
          <div><strong>State:</strong> <a class="state"> ${element.state} </a> </div>
          <div><strong>PIN Code:</strong> <a class="postalCode"> ${element.postalCode} </a> </div>
          <div><strong>City:</strong> <a class="city"> ${element.city} </a> </div>
          <div><strong>Village:</strong> <a class="street"> ${element.street} </a> </div>
          <div><strong>Landmark:</strong> <a class="landmark"> ${element.landmark} </a> </div>
          <div><strong>Landmark:</strong> <a class="landmark"> ${element.label} </a> </div>
          <div><strong>Name:</strong> <a class="name"> ${element.name} </a> </div>
          <div><strong>Mobile number:</strong> <a class="monileNumber" > ${element.mobileNumber} </a> </div>
          <button id="dltbutton"> Delete</button>
        </div>
        `;
      });
    }
    // address module ends here 

    //Profile module starts here
    if(document.getElementById('profile')){
      document.getElementById('profileUsername').innerText = getuser.name;
      document.getElementById('profileEmail').innerText = getuser.email;
      document.getElementById('profileAddress').innerText = `${country} ${state} ${city} ${street}`;
    }

  } catch (error) {
    console.error("Error:", error);
    window.location.href = "/login";
  }
}

function home() {
  window.location.href = "/home";
}

function address() {
  window.location.href = "/address";
}

function profile() {
  window.location.href = "/profile";
}

function returnAndOrders() {
  window.location.href = "/returnAndOrders";
}

function cart() {
  window.location.href = "/cart";
}