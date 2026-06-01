// Handle Registration
const registerForm = document.getElementById("registerForm");
if (registerForm) {
registerForm.addEventListener("submit", (e) => {
e.preventDefault();
const username = document.getElementById("regUsername").value;
const password = document.getElementById("regPassword").value;
localStorage.setItem("user", JSON.stringify({ username, password }));
alert("Registration Successful!");
window.location.href = "login.html";
});}

// Handle Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
loginForm.addEventListener("submit", (e) => {
e.preventDefault();


const username = document.getElementById("loginUsername").value;
const password = document.getElementById("loginPassword").value;
const storedUser = JSON.parse(localStorage.getItem("user"));


if (storedUser && storedUser.username === username && storedUser.password === password) {
localStorage.setItem("loggedIn", "true");
alert("Login Successful!");
window.location.href = "index.html";
} else {
alert("Invalid Credentials!");
}
});
}


// Logout
const logoutLink = document.getElementById("logoutLink");
if (logoutLink) {
logoutLink.addEventListener("click", () => {
localStorage.removeItem("loggedIn");
alert("Logged out");
window.location.href = "index.html";
});
}


// Update Navigation Links
const loginLink = document.getElementById("loginLink");
if (localStorage.getItem("loggedIn") === "true") {
if (loginLink) loginLink.style.display = "none";
if (logoutLink) logoutLink.style.display = "inline";
}


// Campgrounds Data
const campList = document.getElementById("campList");
if (campList) {
const camps = [
{
name: "Sahara Desert Camp",
img: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
price:"$10",
location: "Morocco",
},
{
name: "Rocky Mountain Camp",
img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
price:"$90",
location: "USA",
},
{
name: "Forest Retreat",
img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
price:"$10",
location: "Germany",
},
{
name:"Sea View point",
img:"https://tse1.mm.bing.net/th/id/OIP.W51AfGCX1kwrmS3wpK1NSQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
price:"$20",
location:"Almora,uttarkhand",

},
{
name:"Chandrashilla trek",
img:"https://tse1.mm.bing.net/th/id/OIP.sAsPhq0hsiPqI7wx9YaDYgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
price:"$15",
location:"kedarnath",

}
];


camps.forEach(c => {
campList.innerHTML += `
<div class="camp-card">
<img src="${c.img}" alt="Campground">
<h3>${c.name}</h3>
<P>${c.price}</P>
<p>${c.location}</p>
<button onclick="alert('Campground booked!')">Book Now</button>
</div>`;
});
}
// Add New Campground
const addCampForm = document.getElementById("addCampForm");
if (addCampForm) {
if (localStorage.getItem("loggedIn") !== "true") {
alert("You must be logged in to access this page.");
window.location.href = "login.html";
}


addCampForm.addEventListener("submit", (e) => {
e.preventDefault();


const name = document.getElementById("campName").value;
const location = document.getElementById("campLocation").value;
const price = document.getElementById("campprice").value;
const img = document.getElementById("campImage").value;


let camps = JSON.parse(localStorage.getItem("userCamps")) || [];
camps.push({ name, location, img });
localStorage.setItem("userCamps", JSON.stringify(camps));
alert("Campground Added Successfully!");
window.location.href = "campgrounds.html";
});
}
// show user added camps
let userCamps = JSON.parse(localStorage.getItem("userCamps")) || [];
userCamps.forEach(c => {
campList.innerHTML += `
<div class="camp-card">
<img src="${c.img}" alt="Campground">
<h3>${c.name}</h3>
<p>${c.price}</p>
<p>${c.location}</p>
<button onclick="alert('Campground booked!')">Book Now</button>
</div>`;
});

