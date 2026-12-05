// topnav.js · Part 2 · Abdullah · Top nav
// Your JavaScript goes here.


//  Get the elements from the HTML
//  Select search and dropdown elements
const navbar = document.querySelector("#topnav .navbar");
const mobileSearchButton = document.getElementById("mobileSearchButton");
const searchInput = document.getElementById("searchInput");
const searchClose = document.getElementById("searchClose");

const accountButton = document.getElementById("accountButton");
const dropdown = document.getElementById("dropdown");
const disconnectButton = document.getElementById("disconnectButton");

//  Select user profile elements in the top nav
const navAvatar = document.getElementById("navAvatar");
const navName = document.getElementById("navName");
const dropdownAvatar = document.getElementById("dropdownAvatar");
const dropdownName = document.getElementById("dropdownName");
const dropdownHandle = document.getElementById("dropdownHandle");

//  Update the top nav name, handle, and avatar based on session data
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
    navAvatar.src = "images/avatar-anonymous.svg";
    dropdownAvatar.src = "images/avatar-anonymous.svg";
    disconnectButton.textContent = "Sign out";
  }
}

//  Load saved user on page refresh
const savedRaw = localStorage.getItem("saturn:session");
if (savedRaw) {
  updateTopNavUser(JSON.parse(savedRaw));
}

//  Update immediately when the user signs in
document.addEventListener("saturn:signin", function (event) {
  updateTopNavUser(event.detail);
});

// Filter posts in the feed based on search text or #tag
function filterPosts() {
  const query = searchInput.value.trim().toLowerCase();
  const posts = document.querySelectorAll(".post");
  const emptyMessage = document.querySelector(".empty-message");
  let visibleCount = 0;

  posts.forEach(function (post) {
    const text = post.textContent.toLowerCase();

    if (query === "" || text.includes(query)) {
      post.style.display = "";
      visibleCount = visibleCount + 1;
    } else {
      post.style.display = "none";
    }
  });

  // Show empty message if search finds nothing
  if (emptyMessage) {
    if (query !== "" && visibleCount === 0) {
      emptyMessage.textContent = 'No posts found matching "' + searchInput.value.trim() + '".';
      emptyMessage.hidden = false;
      emptyMessage.style.display = "block";
    } else if (posts.length > 0) {
      emptyMessage.textContent = "No posts yet. Be the first to launch one.";
      emptyMessage.hidden = true;
      emptyMessage.style.display = "";
    }
  }
}

// Re run search if user clicks  Load more button
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("load-more")) {
    filterPosts();
  }
});

//  Open search input on mobile when round search button is tapped
function openMobileSearch() {
  dropdown.classList.add("hidden");
  navbar.classList.add("is-searching");
  searchInput.focus();
}

// Clear search text and collapse mobile search when clicking X
function clearSearch() {
  searchInput.value = "";
  filterPosts();

  if (window.innerWidth <= 768) {
    navbar.classList.remove("is-searching");
  } else {
    searchInput.focus();
  }
}

// Open or close the account dropdown
function toggleDropdown(event) {
  event.stopPropagation();
  dropdown.classList.toggle("hidden");
}

//Close dropdown if user clicks anywhere else on the page
function closeDropdownOutside(event) {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.add("hidden");
  }
}

// 11. Close dropdown when Disconnect GitHub is clicked
function handleDisconnectClick() {
  dropdown.classList.add("hidden");
}

// Connect functions to events
if (mobileSearchButton) mobileSearchButton.addEventListener("click", openMobileSearch);
if (searchInput) searchInput.addEventListener("input", filterPosts);
if (searchClose) searchClose.addEventListener("click", clearSearch);
if (accountButton) accountButton.addEventListener("click", toggleDropdown);
document.addEventListener("click", closeDropdownOutside);
if (disconnectButton) disconnectButton.addEventListener("click", handleDisconnectClick);