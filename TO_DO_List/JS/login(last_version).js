// login page

// ==== Switch Between Login and Register ====
document.querySelectorAll(".swap").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("loginBox").classList.toggle("d-none");
    document.getElementById("registerBox").classList.toggle("d-none");
  });
});

// ==== Show Message in Message Box ====
function showMessage(id, text, type) {
  const msgBox = document.getElementById(id);
  msgBox.textContent = text;
  msgBox.className = `message-box ${type}`;
  msgBox.style.display = "block";
}

// ==== Register Form Logic ====
document.getElementById("regBtn").addEventListener("click", function (e) {
  e.preventDefault();

  const userName = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("regConfirmPassword").value;
  const messageId = "registerMessage";

  if (!userName || !email || !password || !confirmPassword) {
    showMessage(messageId, "Please fill in all fields.", "error");
    return;
  }

  if (password !== confirmPassword) {
    showMessage(messageId, "Passwords do not match.", "error");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // check if email already exists
  if (users.some((u) => u.email === email)) {
    showMessage(messageId, "Email already registered.", "error");
    return;
  }

  users.push({ userName, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  showMessage(messageId, "Registered successfully!", "success");

  setTimeout(() => {
    document.getElementById("loginBox").classList.remove("d-none");
    document.getElementById("registerBox").classList.add("d-none");
    document.getElementById(messageId).style.display = "none";
  }, 1500);
});

// ==== Login Form Logic ====
document.getElementById("logBtn").addEventListener("click", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const messageId = "loginMessage";

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    showMessage(
      messageId,
      `Welcome back, ${user.userName.split(" ")[0]}!`,
      "success"
    );
    setTimeout(() => {
      localStorage.setItem("userData", JSON.stringify(user)); // store logged in user
      window.location.href = "index.html";
    }, 1500);
  } else {
    showMessage(messageId, "Incorrect email or password.", "error");
  }
});
