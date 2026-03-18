// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login Success!");
  window.location.href = "profile.html";
});

// SIGNUP
document.getElementById("signupForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Account Created!");
 window.location.href = "index.html";
});
