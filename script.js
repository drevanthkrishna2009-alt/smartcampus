// ======================= DIGITAL CLOCK ===================
function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) clock.textContent = new Date().toLocaleTimeString();
}
updateClock();
setInterval(updateClock, 1000);

// ======================= ROVER DATA ===================
const rovers = [
  { id: "R-01", zone: "library", status: "Active", battery: 100, temperature: 32, distance: 2.4 },
  { id: "R-02", zone: "admin", status: "Active", battery: 50, temperature: 34, distance: 2.7 },
  { id: "R-03", zone: "C block", status: "Active", battery: 60, temperature: 52, distance: 1.4 },
  { id: "R-04", zone: "D block", status: "InActive", battery: 70, temperature: 42, distance: 2.9 },
  { id: "R-05", zone: "E block", status: "InActive", battery: 90, temperature: 37, distance: 2.5 },
  { id: "R-06", zone: "F block", status: "Active", battery: 80, temperature: 22, distance: 2.8 }
];

// ======================= KPI UPDATES ===================
function updateOnlineCount() {
  const activeRovers = rovers.filter(rover => rover.status === "Active");
  const onlineCountElement = document.getElementById("online-count");
  onlineCountElement.textContent = activeRovers.length + " / " + rovers.length;
}

function updateAverageBattery() {
  const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0);
  const averageBattery = totalBattery / rovers.length;
  const averageBatteryElement = document.getElementById("average-battery");
  averageBatteryElement.textContent = averageBattery.toFixed(2) + " %";
}

function updateDistance() {
  const totalDistance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
  const averageDistance = totalDistance / rovers.length;
  const averageDistanceElement = document.getElementById("distance");
  averageDistanceElement.textContent = averageDistance.toFixed(1) + " km";
}

function updateAlertCount() {
  const alertCount = rovers.reduce((count, rover) => {
    return count +
      (rover.temperature > 50 ? 1 : 0) +
      (rover.battery < 20 ? 1 : 0) +
      (rover.status === "InActive" ? 1 : 0);
  }, 0);
  const alertCountElement = document.getElementById("alert-count");
  alertCountElement.textContent = alertCount;
}

// ======================= RENDER FLEET TABLE ===================
function renderFleet(roverList) {
  const fleetBody = document.getElementById("fleet-body");
  fleetBody.innerHTML = "";

  for (let rover of roverList) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${rover.id}</td>
      <td>${rover.zone}</td>
      <td>${rover.status}</td>
      <td>${rover.battery}%</td>
      <td>${rover.temperature}°C</td>
    `;
    fleetBody.appendChild(row);
  }
}

// Run all functions on page load
updateOnlineCount();
updateAverageBattery();
updateDistance();
updateAlertCount();
renderFleet(rovers);