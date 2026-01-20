// --- State Management ---
let slotsData = []; // Available slots from server
let bookedMeetings = []; // Persistent bookings from server
let activeSlot = null; // Slot currently being booked

// --- Configuration ---
const API_BASE_URL = "http://localhost:3000";
const SLOTS_URL = `${API_BASE_URL}/slots`;
const BOOKINGS_URL = `${API_BASE_URL}/bookings`;

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  refreshAllData();
});

async function refreshAllData() {
  try {
    // Fetch both datasets concurrently for better performance
    const [slotsRes, bookingsRes] = await Promise.all([
      axios.get(`${SLOTS_URL}/getAll`),
      axios.get(`${BOOKINGS_URL}/getAll`),
    ]);

    slotsData = slotsRes.data;
    bookedMeetings = bookingsRes.data;

    renderSlots();
    renderMeetings();
  } catch (err) {
    console.error("Critical: Failed to sync with server:", err);
  }
}

// --- Render Logic ---

function renderSlots() {
  const slotsContainer = document.getElementById("slots-container");
  slotsContainer.innerHTML = "";

  slotsData.forEach((slot) => {
    // Logic: Only display slots that have availability > 0
    if (slot.slot_count > 0) {
      const div = document.createElement("div");
      div.className = "slot-item";
      div.innerHTML = `
                <span class="slot-time">${slot.slot_time}</span>
                <span class="slot-count">${slot.slot_count} Available</span>
            `;
      div.onclick = () => openBookingForm(slot);
      slotsContainer.appendChild(div);
    }
  });
}

function renderMeetings() {
  const meetingGrid = document.getElementById("meeting-grid");
  meetingGrid.innerHTML = "";

  bookedMeetings.forEach((m) => {
    const card = document.createElement("div");
    card.className = "meeting-card";
    card.innerHTML = `
            <p>Hi <b>${m.name}</b>,</p>
            <p>Join at <b>${m.slot_time}</b> via <a href="${m.link}" target="_blank">Google Meet</a></p>
            <button class="cancel-btn" onclick="handleCancellation('${m.id}', '${m.slot_id}')">Cancel Meeting</button>
        `;
    meetingGrid.appendChild(card);
  });
}

// --- Interaction Logic ---

function openBookingForm(slot) {
  activeSlot = slot;
  document.getElementById("booking-form").style.display = "block";
  document.getElementById("success-message").style.display = "none";

  // Reset inputs
  document.getElementById("username").value = "";
  document.getElementById("useremail").value = "";
}

/**
 * Handles the "Confirm Booking" action:
 * 1. Creates a booking record
 * 2. Decrements the slot availability
 */
document.getElementById("confirm-booking-btn").onclick = async function () {
  const name = document.getElementById("username").value;
  const email = document.getElementById("useremail").value;

  if (!name || !email) {
    alert("Please provide both name and email.");
    return;
  }

  try {
    // A. POST new booking to the bookedMeetings array on server
    const bookingPayload = {
      name,
      email,
      slot_time: activeSlot.slot_time,
      slot_id: activeSlot.id,
      link: "https://meet.google.com/syj-cvrt-njo", // Static link or generated
    };
    await axios.post(`${BOOKINGS_URL}/create`, bookingPayload);

    // B. PATCH the slot count (Decrease)
    await axios.patch(`${SLOTS_URL}/editcount/${activeSlot.id}`, {
      action: "decrease",
    });

    // C. Refresh UI & State
    document.getElementById("booking-form").style.display = "none";
    showSuccessMessage(name, activeSlot.slot_time);
    await refreshAllData();
  } catch (err) {
    console.error("Booking Error:", err);
    alert("Booking failed. The slot may no longer be available.");
  }
};

/**
 * Handles Cancellation:
 * 1. Deletes the booking record
 * 2. Restores (+1) the slot availability
 */
window.handleCancellation = async function (bookingId, slotId) {
  if (!confirm("Are you sure you want to cancel this meeting?")) return;

  try {
    // A. Delete from bookings database
    await axios.delete(`${BOOKINGS_URL}/delete/${bookingId}`);

    // B. Restore count in slots database
    await axios.patch(`${SLOTS_URL}/editcount/${slotId}`, {
      action: "increase",
    });

    // C. Refresh
    await refreshAllData();
  } catch (err) {
    console.error("Cancellation Error:", err);
  }
};

// --- Helper Utilities ---

function showSuccessMessage(name, time) {
  const successBox = document.getElementById("success-message");
  successBox.innerHTML = `Success! <b>${name}</b> booked for <b>${time}</b>.`;
  successBox.style.display = "block";

  // Auto-hide using standard setTimeout
  setTimeout(() => {
    successBox.style.display = "none";
  }, 4000);
}
