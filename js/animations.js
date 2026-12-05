const credential = document.querySelector(".credential");
const motionButton = document.querySelector("#motion-button");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setCloudMotion(isPaused) {
  credential.dataset.motion = isPaused ? "paused" : "playing";
  motionButton.textContent = isPaused ? "Mover nubes" : "Pausar nubes";
}

function useMotionPreference(event) {
  setCloudMotion(event.matches);
}

motionButton.addEventListener("click", () => {
  reducedMotion.removeEventListener("change", useMotionPreference);
  setCloudMotion(credential.dataset.motion === "playing");
});

setCloudMotion(reducedMotion.matches);
reducedMotion.addEventListener("change", useMotionPreference);
motionButton.hidden = false;
