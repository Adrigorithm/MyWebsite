class UtilityFocusToggler {
  #utilities = undefined;
  #activeDiv = null;
  #unfocusButton = undefined;

  constructor(utilityContainer, focusDefault) {
    this.#utilities = utilityContainer[0].children;
    this.#unfocusButton = utilityContainer[1];

    this.#unfocusButton.addEventListener("click", () => {
      this.getFocusButton(this.#activeDiv).click();
    });

    let focusDivButton = null;

    for (const utility of this.#utilities) {
      let focusButton = this.getFocusButton(utility);

      if (utility.id === focusDefault)
        focusDivButton = focusButton

      focusButton.addEventListener("click", (e) => {
        const button = e.currentTarget;

        if (button.dataset.icon === "expand") {
          this.focusDiv(utility);
          this.#activeDiv = utility;
          this.#unfocusButton.classList.remove("hidden");
          button.dataset.icon = "contract";
          const svgs = this.getFocusModeSvgs(button);
          svgs.expand.classList.add("hidden");
          svgs.contract.classList.remove("hidden");
        } else {
          this.unfocusDiv(utility);
          this.#activeDiv = null;
          this.#unfocusButton.classList.add("hidden");
          button.dataset.icon = "expand"
          const svgs = this.getFocusModeSvgs(button);
          svgs.expand.classList.remove("hidden");
          svgs.contract.classList.add("hidden");
        }
      })
    }

    focusDivButton?.click();
  }

  getFocusModeSvgs(button) {
    return {
      expand: button.children[1],
      contract: button.children[0]
    }
  }

  getFocusButton(div) {
    return div.querySelector(".toggle-focus");
  }

  focusDiv(div) {
    for (const utility of this.#utilities) {
      if (utility !== div)
        utility.classList.add("hidden");
      else
        utility.classList.remove("border-l-4");
    }
  }

  unfocusDiv(div) {
    for (let i = 0; i < this.#utilities.length; i++) {
      const utility = this.#utilities[i];

      if (utility !== div)
        utility.classList.remove("hidden");
      else if (i > 0)
        utility.classList.add("border-l-4");
    }
  }
}

export { UtilityFocusToggler };
