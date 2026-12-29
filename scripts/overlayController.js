class OverlayController {
  #overlay = undefined;
  #isActive = false;
  #flickerKeyframe = [
    { opacity: .75 },
    { opacity: 0 },
    { opacity: .75 }
  ];
  #flickerTiming = {
    duration: 500,
    iterations: 3
  };

  constructor() {
    this.#overlay = document.getElementById("overlay");
  }

  activate() {
    this.#isActive = true;

    this.#overlay.classList.replace("hidden", "flex");
  }

  deactivate() {
    this.#isActive = false;

    this.#overlay.classList.replace("flex", "hidden");
  }

  isActive() {
    return this.#isActive;
  }

  flicker() {
    this.#overlay.animate(this.#flickerKeyframe, this.#flickerTiming);
  }
}

export { OverlayController };
