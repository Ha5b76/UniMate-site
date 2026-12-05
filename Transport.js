let seats = 3;

const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const studentCards = Array.from(document.querySelectorAll(".student-card"));
const emptyState = document.getElementById("emptyState");
const rideCount = document.getElementById("rideCount");
const mapElement = document.getElementById("map");
const locationButton = document.getElementById("locationBtn");
const campusLocation = "German International University, Cairo, Egypt";
const mapUrl = "https://maps.google.com/maps?q=" + encodeURIComponent(campusLocation) + "&z=15&output=embed";
const mapFrame = document.createElement("iframe");
mapFrame.title = "Map of German International University, Cairo, Egypt";
mapFrame.loading = "lazy";
mapFrame.allowFullscreen = true;
mapFrame.src = mapUrl;
mapElement.appendChild(mapFrame);

function showMsg(text) {
  message.textContent = text;
  message.classList.add("visible");
}

document.querySelectorAll("[data-msg]").forEach(function (button) {
  button.addEventListener("click", function () {
    showMsg(button.dataset.msg);
  });
});

document.getElementById("profileBtn").addEventListener("click", function () {
  showMsg("Your profile is coming soon.");
});

locationButton.addEventListener("click", function () {
  mapFrame.src = mapUrl;
  showMsg("Map centered on " + campusLocation + ".");
});

document.getElementById("filterBtn").addEventListener("click", function () {
  showMsg("Ride filters are coming soon.");
});

searchInput.addEventListener("input", function () {
  const search = searchInput.value.trim().toLowerCase();
  let visibleRides = 0;

  studentCards.forEach(function (card) {
    const matches = (card.dataset.name + " " + card.dataset.university).toLowerCase().includes(search);
    card.hidden = !matches;
    if (matches) visibleRides++;
  });

  rideCount.textContent = visibleRides + (visibleRides === 1 ? " ride" : " rides");
  emptyState.hidden = visibleRides !== 0;
});

document.querySelectorAll(".join-button").forEach(function (button) {
  button.addEventListener("click", function () {
    if (seats === 0) {
      showMsg("Sorry, the car is full.");
      return;
    }

    seats--;
    button.textContent = "Joined";
    button.disabled = true;
    if (seats === 0) {
      document.querySelectorAll(".join-button:not(:disabled)").forEach(function (rideButton) {
        rideButton.disabled = true;
      });
    }
    showMsg("Ride booked! Seats left: " + seats);
  });
});
