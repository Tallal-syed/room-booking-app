// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const [bookings, rooms] = await Promise.all([getBookings(), getRooms()]);

  if (!bookings || bookings.length === 0) {
    container.innerHTML = "<p>You have no bookings yet. Head to <a href=\"booking.html\">Book a Room</a> to make one!</p>";
    return;
  }

  // Look up room names by id
  const roomNames = {};
  rooms.forEach((room) => {
    roomNames[room.id] = room.name;
  });

  container.innerHTML = bookings
    .map(
      (b) => `
      <div class="booking-item">
        <div>
          <strong>${roomNames[b.roomId] || b.roomId}</strong> &mdash; ${b.clubName}<br />
          ${b.date}, ${b.startTime} - ${b.endTime}<br />
          <em>${b.purpose || "No purpose given"}</em>
        </div>
        <button data-id="${b.id}">Cancel</button>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("button[data-id]").forEach((button) => {
    button.addEventListener("click", () => handleCancelClick(button.dataset.id));
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);
