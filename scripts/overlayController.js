class OverlayController {
  #overlay = undefined;
  #isActive = false;

  constructor() {
    this.#overlay = document.getElementById("overlay");
  }

  tryActivate() {
    if (this.#isActive)
      return false;

    this.#isActive = true;

    this.#overlay.classList.replace("hidden", "flex");

    return true;
  }

  tryDeactivate() {
    if (!this.#isActive)
      return false;

    this.#isActive = false;

    this.#overlay.classList.replace("flex", "hidden");

    return true;
  }
}

export { OverlayController };
