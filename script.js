const themeBtn = document.getElementById("themebutton");
const body = document.body;
const form = document.getElementById("regForm");
const message = document.getElementById("message");


themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});


form.addEventListener("submit", (e) => {
  e.preventDefault();
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  
  if (username.length < 3) {
    showMessage("Username must be at least 3 characters", "error");
    return; 
  }

 
  if (!email.includes("@")) {
    showMessage("Email must contain @", "error");
    return;
  }

  
  if (password.length < 6) {
    showMessage("Password must be at least 6 characters", "error");
    return;
  }

  
  showMessage("Registration successful!", "success");
});

function showMessage(msg, type) {
  message.textContent = msg;
  message.className = type;
}

const outerDiv = document.getElementById("outer");
const innerDiv = document.getElementById("inner");
const btn = document.getElementById("button");

btn.addEventListener("click", () => {
  console.log("Button Clicked");
});

// Bubbling 
innerDiv.addEventListener("click", () => {
  console.log("Inner div clicked Bubbling");
});

outerDiv.addEventListener("click", () => {
  console.log("Outer div clicked Bubbling");
});

// Capturing 
innerDiv.addEventListener("click", () => {
  console.log("Inner div clicked Capturing");
}, { capture: true });

outerDiv.addEventListener("click", () => {
  console.log("Outer dov clicked Capturing");
}, { capture: true });

