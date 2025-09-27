// === DOM ELEMENTS ===
const form = document.getElementById("checkInForm");
const nameInput = document.getElementById("attendeeName");
const teamSelect = document.getElementById("teamSelect");

const attendeeCountSpan = document.getElementById("attendeeCount");
const waterCountSpan = document.getElementById("waterCount");
const zeroCountSpan = document.getElementById("zeroCount");
const powerCountSpan = document.getElementById("powerCount");

const greeting = document.getElementById("greeting");
const progressBar = document.getElementById("progressBar");

// Container for attendee list
const teamStats = document.querySelector(".team-stats");
const attendeeListContainer = document.createElement("div");
attendeeListContainer.classList.add("attendee-list");
teamStats.appendChild(attendeeListContainer);

// === CONSTANTS ===
const maxCount = 50;

// === STATE (load from localStorage if exists) ===
let state = JSON.parse(localStorage.getItem("attendanceState")) || {
  total: 0,
  teams: {
    water: 0,
    zero: 0,
    power: 0,
  },
  attendees: [], // { name, team }
};

// === FUNCTIONS ===
function updateUI() {
  // Total + team counters
  attendeeCountSpan.textContent = state.total;
  waterCountSpan.textContent = state.teams.water;
  zeroCountSpan.textContent = state.teams.zero;
  powerCountSpan.textContent = state.teams.power;

  // Progress bar
  const percentage = (state.total / maxCount) * 100;
  progressBar.style.width = percentage + "%";

  // Attendee list
  attendeeListContainer.innerHTML = "<h4>Attendee List</h4>";
  const ul = document.createElement("ul");
  state.attendees.forEach((a) => {
    const li = document.createElement("li");
    li.textContent = `${a.name} — ${formatTeamName(a.team)}`;
    ul.appendChild(li);
  });
  attendeeListContainer.appendChild(ul);

  // Save to localStorage
  localStorage.setItem("attendanceState", JSON.stringify(state));

  // Celebration check
  if (state.total >= maxCount) {
    celebrate();
  }
}

function formatTeamName(teamKey) {
  switch (teamKey) {
    case "water": return "Team Water Wise 🌊";
    case "zero": return "Team Net Zero 🌿";
    case "power": return "Team Renewables ⚡";
    default: return "Unknown Team";
  }
}

function greetAttendee(name, teamName) {
  greeting.textContent = `Welcome, ${name} from ${teamName}! 🎉`;
}

function celebrate() {
  if (document.querySelector(".celebration")) return; // prevent duplicates

  const winningTeam = Object.keys(state.teams).reduce((a, b) =>
    state.teams[a] >= state.teams[b] ? a : b
  );

  const celebrationMsg = document.createElement("div");
  celebrationMsg.classList.add("celebration");
  celebrationMsg.innerHTML = `
    🎊 Attendance goal reached! 🎊<br>
    The winning team is <strong>${formatTeamName(winningTeam)}</strong>!
  `;
  document.body.appendChild(celebrationMsg);
}

// === EVENT HANDLER ===
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const team = teamSelect.value;
  const teamName = teamSelect.selectedOptions[0].text;

  if (!name || !team) return;

  // Update state
  state.total++;
  state.teams[team]++;
  state.attendees.push({ name, team });

  // Greet + refresh UI
  greetAttendee(name, teamName);
  updateUI();

  // Reset form
  form.reset();
});

// === INIT ===
updateUI();
