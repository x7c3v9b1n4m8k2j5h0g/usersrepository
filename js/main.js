const clock = document.querySelector("#clock-value");
const date = document.querySelector("#clock-date");
const timeZone = "America/Lima";
const clockFormatter = new Intl.DateTimeFormat("es-PE", {
  timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
const dateFormatter = new Intl.DateTimeFormat("es-PE", {
  timeZone,
  weekday: "long",
  day: "numeric",
  month: "short",
  year: "numeric",
});
const dateAttributeFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

let clockTimer;

function capitalize(value) {
  return value.charAt(0).toLocaleUpperCase("es-PE") + value.slice(1);
}

function updateClock() {
  clearTimeout(clockTimer);
  const now = new Date();
  const timeText = clockFormatter.format(now);
  const { weekday, day, month, year } = Object.fromEntries(
    dateFormatter.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const dateText = `${capitalize(weekday)}, ${day} ${capitalize(month.replace(".", ""))} ${year}`;

  clock.textContent = timeText;
  clock.dateTime = timeText;

  if (date.textContent !== dateText) {
    date.textContent = dateText;
    const dateParts = Object.fromEntries(
      dateAttributeFormatter.formatToParts(now).map(({ type, value }) => [type, value]),
    );
    date.dateTime = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
  }

  clockTimer = setTimeout(updateClock, 1000 - Date.now() % 1000);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearTimeout(clockTimer);
  } else {
    updateClock();
  }
});

document.querySelector("#back-button").addEventListener("click", () => {
  window.history.back();
});

updateClock();
