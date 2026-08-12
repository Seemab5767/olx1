/* =========================================================
   YOUTUBE CLONE - JAVASCRIPT
   Rule for this project: ONLY use document.getElementById()
   and addEventListener(). No querySelector, no frameworks.
   ========================================================= */


/* ---------------------------------------------------------
   1. SIDEBAR MENU BUTTON
   Concept: DOM manipulation (classList.toggle)
   Clicking the hamburger icon collapses/expands the sidebar.
   We toggle a CSS class ("collapsed") instead of writing
   inline styles - this keeps CSS and JS responsibilities separate.
   --------------------------------------------------------- */
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function () {
  // classList.toggle adds the class if it's missing, or removes it if present
  sidebar.classList.toggle("collapsed");
});


/* ---------------------------------------------------------
   2 & 3. SEARCH BUTTON + ENTER KEY
   Concept: reading input value with getElementById, event.key
   We read the text typed by the user and show it in an alert.
   The same function is reused for both the click and the
   "Enter" keypress, so we don't repeat code.
   --------------------------------------------------------- */
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Reusable function that performs the search action
function performSearch() {
  const searchText = searchInput.value; // .value reads whatever the user typed

  if (searchText.trim() === "") {
    alert("Please type something to search!");
  } else {
    alert("You searched for: " + searchText);
  }
}

// Clicking the search button triggers search
searchBtn.addEventListener("click", performSearch);

// Pressing a key inside the search box checks if it was "Enter"
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    performSearch();
  }
});


/* ---------------------------------------------------------
   4. LIKE BUTTONS (for all 12 video cards)
   Concept: for-loop + getElementById + classList.toggle
   Each card has a button with id "likeBtn1", "likeBtn2", etc.
   We loop from 1 to 12 and attach a click listener to each one.
   This still only uses getElementById + addEventListener,
   just called multiple times inside a loop.
   --------------------------------------------------------- */
const totalVideoCards = 12;

for (let i = 1; i <= totalVideoCards; i++) {
  const likeButton = document.getElementById("likeBtn" + i);

  likeButton.addEventListener("click", function () {
    // toggle the "liked" class -> CSS handles the color change
    likeButton.classList.toggle("liked");

    if (likeButton.classList.contains("liked")) {
      likeButton.textContent = "👍 Liked";
    } else {
      likeButton.textContent = "👍 Like";
    }
  });
}


/* ---------------------------------------------------------
   5. SUBSCRIBE BUTTONS (for all 12 video cards)
   Concept: textContent manipulation + classList.toggle
   Clicking Subscribe changes the label to "Subscribed" and
   clicking again reverts it back to "Subscribe".
   --------------------------------------------------------- */
for (let i = 1; i <= totalVideoCards; i++) {
  const subButton = document.getElementById("subBtn" + i);

  subButton.addEventListener("click", function () {
    subButton.classList.toggle("subscribed");

    if (subButton.classList.contains("subscribed")) {
      subButton.textContent = "Subscribed";
    } else {
      subButton.textContent = "Subscribe";
    }
  });
}


/* ---------------------------------------------------------
   6. DARK MODE TOGGLE
   Concept: classList.toggle on <body>
   All the dark-mode colors are already defined in style.css
   under the ".dark-mode" class selectors. JS just needs to
   add/remove that ONE class on the body element.
   --------------------------------------------------------- */
const darkModeBtn = document.getElementById("darkModeBtn");
const body = document.getElementById("body");

darkModeBtn.addEventListener("click", function () {
  body.classList.toggle("dark-mode");

  // Update button label so the user knows which mode they'll switch to next
  if (body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "☀️ Light Mode";
  } else {
    darkModeBtn.textContent = "🌙 Dark Mode";
  }
});


/* ---------------------------------------------------------
   7. NOTIFICATION BELL
   Concept: showing/hiding an element with classList.toggle
   Clicking the bell reveals a small message box.
   Clicking it again hides the message.
   --------------------------------------------------------- */
const notificationBell = document.getElementById("notificationBell");
const notificationMsg = document.getElementById("notificationMsg");

notificationBell.addEventListener("click", function () {
  notificationMsg.classList.toggle("show");
});


/* ---------------------------------------------------------
   8. PROFILE IMAGE DROPDOWN
   Concept: showing/hiding an element with classList.toggle
   Clicking the profile picture opens a small dropdown menu
   with links like "Your Channel", "Settings", "Sign Out".
   --------------------------------------------------------- */
const profileImg = document.getElementById("profileImg");
const profileDropdown = document.getElementById("profileDropdown");

profileImg.addEventListener("click", function () {
  profileDropdown.classList.toggle("show");
});


/* ---------------------------------------------------------
   9. VIDEO CARD HOVER EFFECT
   Concept: CSS handles this one!
   The ".video-card:hover" rule inside style.css already scales
   up the card and adds a shadow on mouseover using
   "transform: scale(1.03)". No JavaScript is required for a
   simple hover effect - this is a great example of choosing
   CSS over JS when possible.
   --------------------------------------------------------- */


/* ---------------------------------------------------------
   10. FILTER BUTTONS (All / Music / Gaming / Programming / News / Sports)
   Concept: getAttribute, classList, comparing values
   Clicking a filter button:
     a) highlights that button (adds "active-filter" class,
        removes it from the others)
     b) shows only the video cards matching that category,
        and hides the rest, using the "data-category" attribute
        we set on each <article> in the HTML.
   --------------------------------------------------------- */

// Group all filter button ids together with the category they represent
const filterButtonIds = [
  { id: "filterAll", category: "all" },
  { id: "filterMusic", category: "music" },
  { id: "filterGaming", category: "gaming" },
  { id: "filterProgramming", category: "programming" },
  { id: "filterNews", category: "news" },
  { id: "filterSports", category: "sports" }
];

// Helper function: removes the "active-filter" highlight from every filter button
function clearActiveFilters() {
  for (let i = 0; i < filterButtonIds.length; i++) {
    const btn = document.getElementById(filterButtonIds[i].id);
    btn.classList.remove("active-filter");
  }
}

// Helper function: shows/hides video cards based on the chosen category
function applyFilter(chosenCategory) {
  for (let i = 1; i <= totalVideoCards; i++) {
    const card = document.getElementById("videoCard" + i);
    const cardCategory = card.getAttribute("data-category");

    if (chosenCategory === "all" || cardCategory === chosenCategory) {
      card.style.display = "block"; // show matching cards
    } else {
      card.style.display = "none";  // hide non-matching cards
    }
  }
}

// Attach a click listener to each filter button
for (let i = 0; i < filterButtonIds.length; i++) {
  const currentId = filterButtonIds[i].id;
  const currentCategory = filterButtonIds[i].category;
  const button = document.getElementById(currentId);

  button.addEventListener("click", function () {
    clearActiveFilters();               // un-highlight all buttons first
    button.classList.add("active-filter"); // highlight only the clicked one
    applyFilter(currentCategory);       // show/hide cards accordingly
  });
}


/* ---------------------------------------------------------
   BONUS: Close dropdown / notification when clicking elsewhere
   Concept: event.target, comparing element references
   This is a common beginner pain point, so it's included with
   extra comments below in the "Common Mistakes" notes.
   --------------------------------------------------------- */
document.addEventListener("click", function (event) {
  // If the click target is NOT the profile image and NOT the dropdown itself, close the dropdown
  if (event.target.id !== "profileImg" && event.target.id !== "profileDropdown") {
    profileDropdown.classList.remove("show");
  }

  // Same idea for the notification bell message
  if (event.target.id !== "notificationBell" && event.target.id !== "notificationMsg") {
    notificationMsg.classList.remove("show");
  }
});
