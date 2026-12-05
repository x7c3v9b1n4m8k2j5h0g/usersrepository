const clock = document.querySelector("#clock-value");
const date = document.querySelector("#clock-date");
const statusTime = document.querySelector("#status-time");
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
  statusTime.textContent = timeText.slice(0, 5);
  statusTime.dateTime = timeText.slice(0, 5);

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


// Pantalla completa: conserva la composición de la tarjeta en escritorio y móvil.
const phone = document.querySelector(".phone");
const fullscreenButton = document.querySelector("#fullscreen-button");
const fullscreenNotice = document.querySelector("#fullscreen-notice");
let noticeTimer;

function updateFullscreenButton() {
  const isFullscreen = document.fullscreenElement === phone;
  fullscreenButton.dataset.fullscreen = isFullscreen ? "active" : "inactive";
  fullscreenButton.setAttribute(
    "aria-label",
    isFullscreen ? "Salir de pantalla completa" : "Activar pantalla completa",
  );
  fullscreenButton.title = isFullscreen ? "Salir de pantalla completa" : "Pantalla completa";
}

function showFullscreenNotice(message) {
  fullscreenNotice.textContent = message;
  fullscreenNotice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    fullscreenNotice.hidden = true;
  }, 5000);
}

fullscreenButton.addEventListener("click", async () => {
  if (typeof phone.requestFullscreen !== "function" || typeof document.exitFullscreen !== "function") {
    showFullscreenNotice(
      "Este navegador no permite activar pantalla completa desde la página. Prueba con un navegador actualizado que admita esta función.",
    );
    return;
  }

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await phone.requestFullscreen();
    }
  } catch (error) {
    showFullscreenNotice(
      "No se pudo activar la pantalla completa. Revisa los permisos del navegador e inténtalo nuevamente.",
    );
  }
});

document.addEventListener("fullscreenchange", updateFullscreenButton);
fullscreenButton.hidden = false;
updateFullscreenButton();

