let count = 0; // Initialize count to 0

function displayCount() {
  document.getElementById("countDisplay").innerHTML = count;
}

// Increase Followers
function increaseCount() {
  count++;
  displayCount();
  checkCountValue();
}

// Check Count & Show Alerts at Milestones
function checkCountValue() {
  if (count === 10) {
    alert("Your Instagram post gained 10 followers! Congratulations!");
  } else if (count === 20) {
    alert("Your Instagram post gained 20 followers! Keep it up!");
  }
}

// 🔄 Reset Followers Count Function
function resetCount() {
  count = 0; // Reset to 0
  displayCount(); // Update display
  alert("Followers count has been reset!"); // Pop-up message
}
