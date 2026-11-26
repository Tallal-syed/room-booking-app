// booking.js
//
// Handles the "Book a Room" form on booking.html.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  const rooms = await getRooms();

  rooms.forEach((room) => {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = `${room.name} (capacity ${room.capacity})`;
    select.appendChild(option);
  });
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const statusEl = document.getElementById("form-status");
  statusEl.className = "status-message";

  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value.trim(),
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value.trim(),
  };

  // Simple client-side validation
  if (bookingData.endTime <= bookingData.startTime) {
    statusEl.textContent = "End time must be after start time.";
    statusEl.classList.add("error");
    return;
  }

  try {
    await createBooking(bookingData);
    statusEl.textContent = "Booking submitted successfully!";
    statusEl.classList.add("success");
    event.target.reset();
  } catch (error) {
    statusEl.textContent = error.message;
    statusEl.classList.add("error");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
