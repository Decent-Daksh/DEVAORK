function catogery() {
  const displayALlMenu = document.getElementsByClassName("all-menu")[0];
  if (displayALlMenu.style.display === "none") {
    displayALlMenu.style.display = "flex";
  } else {
    displayALlMenu.style.display = "none";
  }
}

function gotoLoginPage(){
  window.location.href = "login";
}