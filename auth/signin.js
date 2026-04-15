const sendData = async (event) => {
  event.preventDefault(); // Prevent form submission

  // Get form data
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const deviceName = navigator.userAgent;

  try {
    // Send the data to the server
    const response = await fetch("http://localhost:5000/api/auth/loggin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, deviceName }),
    });

    // Parse the response
    const result = await response.json();

    if (response.ok) {
      // Store the token in localStorage
      localStorage.setItem("devaork-authtoken", result.authtoken);
      window.location.href = "/home";
    } else {
      const alertArea = document.getElementById("alertArea");
      alertArea.style.display = "flex";
      alertArea.textContent = JSON.stringify(result);
      setTimeout(() => {
        alertArea.style.display = "none";
      }, 5000);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred while Loggin.");
  }
};

function needHelp() {
  const x = document.getElementById("help");
  if (x.style.display === "none") {
    x.style.display = "flex";
  } else {
    x.style.display = "none";
  }
}
