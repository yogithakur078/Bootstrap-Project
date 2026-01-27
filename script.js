 
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const user = JSON.parse(localStorage.getItem("userData"));

  if (isLoggedIn && user) {
    // Login / Signup hide
    document.getElementById("loginNav").classList.add("d-none");
    document.getElementById("signupNav").classList.add("d-none");

    // Dashboard / Logout show
    document.getElementById("dashboardNav").classList.remove("d-none");
    document.getElementById("logoutNav").classList.remove("d-none");

    // Username show
    document.getElementById("navUserName").innerText = user.name;
  }

  function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userData");
    window.location.href = "index.html";
  }




//  // Animation on scroll 
  AOS.init({
    duration: 1800,
     
  });
 
    // Date Picker
  document.getElementById("dateLabel").onclick = function () {
    document.getElementById("realDate").showPicker();
  };

  function setDate(val) {
    document.getElementById("dateLabel").innerText = val;
  } 
