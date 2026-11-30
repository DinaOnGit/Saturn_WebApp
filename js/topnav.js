// topnav.js · Part 2 · Abdullah · Top nav
// Your JavaScript goes here.
//  Get the elements from the HTML
// Search input and clear button
const searchInput = document.getElementById("searchInput");
const searchClose = document.getElementById("searchClose");

const accountButton = document.getElementById("accountButton");
const dropdown = document.getElementById("dropdown");
const disconnectButton = document.getElementById("disconnectButton");

//Select user profile elements in the top nav
const navAvatar = document.getElementById("navAvatar");
const navName = document.getElementById("navName");
const dropdownAvatar = document.getElementById("dropdownAvatar");
const dropdownName = document.getElementById("dropdownName");
const dropdownHandle = document.getElementById("dropdownHandle");

// Update the top nav name,handle,avatar based on session data
function updateTopNavUser(session) {
  if (!session) return;

  if (session.method === "github" && session.profile) {
    navName.textContent = session.profile.name;
    dropdownName.textContent = session.profile.name;
    dropdownHandle.textContent = "@" + session.profile.login;
    navAvatar.src = session.profile.avatarUrl;
    dropdownAvatar.src = session.profile.avatarUrl;
    disconnectButton.textContent = "Disconnect GitHub";
  } else {
    navName.textContent = "Anonymous";
    dropdownName.textContent = "Anonymous";
    dropdownHandle.textContent = "@anonymous";
    navAvatar.src = "images/icon-anonymous.svg";
    dropdownAvatar.src = "images/icon-anonymous.svg";
    disconnectButton.textContent = "Sign out";
  }
}

//  load saved user on page refresh 
const savedRaw = localStorage.getItem("saturn:session");
if (savedRaw) {
  updateTopNavUser(JSON.parse(savedRaw));
}

// Update immediately when the user signs in 
document.addEventListener("saturn:signin", function (event) {
  updateTopNavUser(event.detail);
});

//  SShow search bar when search icon is clicked
// Clear text when clicking X
function clearSearch() {
searchInput.value = "";
searchInput.focus();
}

// Open or colse the account dropdown
function toggleDropdown(event) {
  event.stopPropagation();
  dropdown.classList.toggle("hidden");
}

// Close dropdown if user clicks anywhere else on the page
function closeDropdownOutside(event) {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.add("hidden");
  }
}

// Close dropdown when Disconnect GitHub is clicked 
function handleDisconnectClick() {
  dropdown.classList.add("hidden");
}

// Connect functions to events
searchClose.addEventListener("click", clearSearch);
accountButton.addEventListener("click", toggleDropdown);
document.addEventListener("click", closeDropdownOutside);
disconnectButton.addEventListener("click", handleDisconnectClick);