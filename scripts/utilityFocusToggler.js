class UtilityFocusToggler {
  #utilities = undefined;

  constructor(utilityContainer) {
    this.#utilities = utilityContainer.children;

    for (const utility of this.#utilities) {
      utility.querySelector(".toggle-focus").addEventListener("click", (e) => {
        const button = e.target;

        if (button.innerHTML === "[ + ]") {
          this.focusDiv(utility);
          button.innerHTML = "[ - ]";
        } else {
          this.unfocusDiv(utility);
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
