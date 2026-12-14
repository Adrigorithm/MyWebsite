class UtilityFocusToggler {
  #utilities = undefined;
  #activeDiv = null;
  #unfocusButton = undefined;

  constructor(utilityContainer) {
    this.#utilities = utilityContainer[0].children;
    this.#unfocusButton = utilityContainer[1];

    this.#unfocusButton.addEventListener("click", () => {
      this.unfocusDiv(this.#activeDiv);
    });

    for (const utility of this.#utilities) {
      utility.querySelector(".toggle-focus").addEventListener("click", (e) => {
        const button = e.target;

        if (button.innerHTML === "[ + ]") {
          this.focusDiv(utility);
          this.#activeDiv = utility;
          this.#unfocusButton.classList.remove("hidden");
          button.innerHTML = "[ - ]";
        } else {
          this.unfocusDiv(utility);
          this.#activeDiv = null;
          this.#unfocusButton.classList.add("hidden");
          button.innerHTML = "[ + ]"
        }
      })
    }
  }

  focusDiv(div) {
    for (const utility of this.#utilities) {
      if (utility !== div)
        utility.classList.add("hidden");
    }
  }

  unfocusDiv(div) {
    for (const utility of this.#utilities) {
      if (utility !== div)
        utility.classList.remove("hidden");
    }
  }
}

export { UtilityFocusToggler };
