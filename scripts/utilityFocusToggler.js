class UtilityFocusToggler {
  #utilities = undefined;
  #activeDiv = null;
  #unfocusButton = undefined;

  constructor(utilityContainer, focusDefault) {
    this.#utilities = utilityContainer[0].children;
    this.#unfocusButton = utilityContainer[1];

    this.#unfocusButton.addEventListener("click", () => {
      this.unfocusDiv(this.#activeDiv);
    });

    let focusDivButton = null;

    for (const utility of this.#utilities) {
      let focusButton = this.getFocusButton(utility);

      if (utility.id === focusDefault)
        focusDivButton = focusButton

      focusButton.addEventListener("click", (e) => {
        const button = e.target;

        if (button.innerText === "[ + ]") {
          this.focusDiv(utility);
          this.#activeDiv = utility;
          this.#unfocusButton.classList.remove("hidden");
          button.innerHtml = "[ - ]";
        } else {
          this.unfocusDiv(utility);
          this.#activeDiv = null;
          this.#unfocusButton.classList.add("hidden");
          button.innerHtml = "[ + ]"
        }
      })
    }

    focusDivButton?.click();
  }

  getFocusButton(div) {
    return div.querySelector(".toggle-focus");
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
