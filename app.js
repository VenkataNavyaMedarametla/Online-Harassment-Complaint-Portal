const BASE_URL = "http://localhost:3000/api/complaints";
const AUTH_URL = "http://localhost:3000/api/auth";

// ---------- Helpers ----------
function $(id) {
  return document.getElementById(id);
}

// ---------- Navbar ----------
function renderNavbar() {

  const nav = document.getElementById("navbar");

  if (!nav) return;

  const mode = localStorage.getItem("mode");

  if (mode === "user" || mode === "guest") {

    nav.innerHTML = `

    <nav class="bg-slate-900 p-4 flex gap-6">

      <a href="dashboard.html">Dashboard</a>

      <a href="submit.html">File Complaint</a>

      <a href="track.html">Track</a>

      <a href="#" onclick="logout()">Logout</a>

    </nav>`;

  } else {

    nav.innerHTML = `

    <nav class="bg-slate-900 p-4 flex gap-6">

      <a href="register.html">Register</a>

      <a href="login.html">Login</a>

      <a href="submit.html" onclick="guestMode()">Guest</a>

      <a href="admin.html">Admin</a>

      <a href="contact.html">Contact</a>

    </nav>`;

  }

}

renderNavbar();

// ---------- Guest ----------
function guestMode() {

  localStorage.setItem("mode", "guest");

}

// ---------- Logout ----------
function logout() {

  localStorage.clear();

  location.href = "index.html";

}

// ---------- Register ----------
async function registerUser() {

  const user = {

    name: $("regName")?.value.trim(),

    email: $("regEmail")?.value.trim(),

    phone: $("regPhone")?.value.trim(),

    age: $("regAge")?.value.trim(),

    gender: $("regGender")?.value.trim(),

    location: $("regLocation")?.value.trim(),

    password: $("regPass")?.value.trim()

  };

  if(
    !user.name ||
    !user.email ||
    !user.phone ||
    !user.age ||
    !user.gender ||
    !user.location ||
    !user.password
  ){

    $("regResult").innerText =
      "⚠️ Fill all fields";

    return;

  }

  try {

    const response = await fetch(

      AUTH_URL + "/register",

      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(user)

      }

    );

    const data = await response.json();

    if(!response.ok){

      $("regResult").innerText =
        data.error || "Registration failed";

      return;

    }

    $("regResult").innerText =
      "✅ Registration successful";

    setTimeout(() => {

      location.href = "login.html";

    }, 1000);

  } catch(error){

    console.log(error);

    $("regResult").innerText =
      "❌ Server error";

  }

}

// ---------- User Login ----------
async function userLogin() {

  const email =
    $("loginEmail")?.value.trim();

  const password =
    $("loginPass")?.value.trim();

  if(!email || !password){

    $("loginResult").innerText =
      "⚠️ Enter email and password";

    return;

  }

  try {

    const response = await fetch(

      AUTH_URL + "/login",

      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          email,
          password

        })

      }

    );

    const data = await response.json();

    if(!response.ok){

      $("loginResult").innerText =
        data.error || "Login failed";

      return;

    }

    // SAVE USER DATA

    localStorage.setItem(
      "mode",
      "user"
    );

    localStorage.setItem(
      "userId",
      data.user.id
    );

    localStorage.setItem(
      "userName",
      data.user.name
    );

    localStorage.setItem(
      "userEmail",
      data.user.email
    );

    $("loginResult").innerText =
      "✅ Login successful";

    setTimeout(() => {

      location.href =
        "dashboard.html";

    }, 1000);

  } catch(error){

    console.log(error);

    $("loginResult").innerText =
      "❌ Server error";

  }

}

// ---------- Admin Login ----------
function adminLogin() {

  const user =
    $("adminUser")?.value;

  const pass =
    $("adminPass")?.value;

  if (
    user === "admin" &&
    pass === "1234"
  ) {

    location.href =
      "admin-dashboard.html";

  } else {

    alert(
      "Invalid admin credentials"
    );

  }

}

// ---------- Submit Complaint ----------
async function submitComplaint() {

  try {

    let mail =
      $("email")?.value;

    if(
      localStorage.getItem("mode")
      === "user"
    ){

      mail =
        localStorage.getItem(
          "userEmail"
        );

    }

    const body = {

      email: mail,

      description:
        $("description")?.value,

      location:
        $("location")?.value,

      userName:
        localStorage.getItem(
          "userName"
        ) || "Guest",

      accusedName:
        $("accusedName")?.value,

      contact:
        $("contact")?.value,

      mode:
        localStorage.getItem("mode")
        || "guest"

    };

    const response = await fetch(

      BASE_URL,

      {

        method: "POST",

        headers: {
          "Content-Type":
          "application/json"
        },

        body: JSON.stringify(body)

      }

    );

    const data =
      await response.json();

    if(!response.ok){

      alert(
        data.error ||
        "Complaint failed"
      );

      return;

    }

    if($("result")){

      $("result").innerHTML = `

        ✅ Complaint Submitted Successfully

        <br><br>

        Tracking ID:
        ${data.trackingId}

      `;

    }

  } catch(error){

    console.log(error);

    alert("Server error");

  }

}

// ---------- Track Complaint ----------
async function trackComplaint() {

  try {

    const id =
      $("complaintId")?.value;

    const response = await fetch(

      BASE_URL + "/" + id

    );

    const data =
      await response.json();

    if($("trackResult")){

      $("trackResult").innerText =
        JSON.stringify(
          data,
          null,
          2
        );

    }

  } catch(error){

    console.log(error);

  }

}

// ---------- Admin Dashboard ----------
async function loadAllComplaints() {

  try {

    const response =
      await fetch(BASE_URL);

    const data =
      await response.json();

    if($("adminResult")){

      $("adminResult").innerText =
        JSON.stringify(
          data,
          null,
          2
        );

    }

  } catch(error){

    console.log(error);

  }

}