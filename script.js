/*
    script.js - used on every page
    CS 111 Final Project - Bennett Price

    Makes the Contact button open and close the contact dropdown.
*/

// Get the Contact button and the dropdown from the page
const contactBtn = document.getElementById("contactBtn");
const contactDropdown = document.getElementById("contactDropdown");

// Keeps track of whether the dropdown is showing (starts hidden)
let isOpen = false;

// Returns true if the dropdown is showing, false if it is hidden
function isDropdownOpen() {
    return isOpen;
}

// Shows the dropdown if it is hidden, or hides it if it is showing
function toggleDropdown() {
    if (isDropdownOpen()) {
        contactDropdown.classList.remove("show");
        isOpen = false;
    } else {
        contactDropdown.classList.add("show");
        isOpen = true;
    }
}

// Run toggleDropdown every time the Contact button is clicked
contactBtn.addEventListener("click", toggleDropdown);
