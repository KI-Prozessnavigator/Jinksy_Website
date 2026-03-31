const dayButtons = document.querySelectorAll(".day-button");
const slotGrid = document.getElementById("slotGrid");
const slotHint = document.getElementById("slotHint");
const selectedSlot = document.getElementById("selectedSlot");
const bookingForm = document.getElementById("bookingForm");
const bookingSuccess = document.getElementById("bookingSuccess");
const selectedDayInput = document.getElementById("selectedDay");
const selectedTimeInput = document.getElementById("selectedTime");

const slotData = {
  Mo: [
    { time: "10:00", available: true },
    { time: "12:30", available: false },
    { time: "15:00", available: true },
    { time: "17:30", available: false },
  ],
  Di: [
    { time: "10:00", available: false },
    { time: "12:00", available: true },
    { time: "14:30", available: true },
    { time: "17:00", available: true },
  ],
  Mi: [
    { time: "11:00", available: true },
    { time: "13:30", available: false },
    { time: "16:00", available: true },
    { time: "18:00", available: false },
  ],
  Do: [
    { time: "10:30", available: true },
    { time: "13:00", available: true },
    { time: "15:30", available: false },
    { time: "18:00", available: true },
  ],
  Fr: [
    { time: "09:30", available: false },
    { time: "12:00", available: true },
    { time: "14:00", available: true },
    { time: "16:30", available: false },
  ],
  Sa: [
    { time: "10:00", available: true },
    { time: "12:00", available: true },
    { time: "14:00", available: false },
    { time: "15:30", available: true },
  ],
};

const renderSlots = (day) => {
  if (!slotGrid) return;
  slotGrid.innerHTML = "";
  const slots = slotData[day] || [];

  slots.forEach((slot) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slot";
    button.textContent = slot.time;
    if (slot.available) {
      button.classList.add("is-free");
      button.addEventListener("click", () => selectSlot(day, slot.time, button));
    } else {
      button.classList.add("is-booked");
      button.disabled = true;
    }
    slotGrid.appendChild(button);
  });
};

const selectSlot = (day, time, button) => {
  document.querySelectorAll(".slot").forEach((slot) => {
    slot.classList.remove("is-selected");
  });
  button.classList.add("is-selected");
  if (selectedSlot) {
    selectedSlot.textContent = `Ausgewählt: ${day} · ${time}`;
  }
  if (selectedDayInput) selectedDayInput.value = day;
  if (selectedTimeInput) selectedTimeInput.value = time;
  if (bookingSuccess) bookingSuccess.hidden = true;
};

dayButtons.forEach((button) => {
  button.addEventListener("click", () => {
    dayButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    const day = button.getAttribute("data-day");
    if (day) {
      renderSlots(day);
      if (slotHint) slotHint.style.display = "none";
      if (selectedSlot) {
        selectedSlot.textContent = "Kein Slot ausgewählt";
      }
      if (selectedDayInput) selectedDayInput.value = day;
      if (selectedTimeInput) selectedTimeInput.value = "";
    }
  });
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (bookingSuccess) bookingSuccess.hidden = false;
    bookingForm.reset();
    if (selectedSlot) {
      selectedSlot.textContent = "Kein Slot ausgewählt";
    }
    if (selectedDayInput) selectedDayInput.value = "";
    if (selectedTimeInput) selectedTimeInput.value = "";
  });
}
