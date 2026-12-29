class Router {
  #navbar;
  #navbarControls;
  #contents;
  #overlayController;
  #isActive = false;

  #isNavbarFirstShow = true;

  constructor(navbar, navbarControls, contents, overlayController) {
    this.#navbar = navbar;
    this.#navbarControls = navbarControls;
    this.#contents = contents;
    this.#overlayController = overlayController;
  }

  setup() {
    this.closeNavbar(false);

    let headerHeight = document.getElementsByTagName("header")[0].clientHeight;
    this.#navbar.style.top = `${headerHeight}px`;

    this.#navbarControls[0].addEventListener("click", () => {
      if (this.#overlayController.isActive()) {
        this.#overlayController.flicker();
        return;
      }

      if (this.#isNavbarFirstShow) {
        let navbarNav = this.#navbar.parentElement;

        navbarNav.classList.remove("invisible");
        navbarNav.classList.add("transition-margin-left");

        this.#isNavbarFirstShow = false;
      }

      this.openNavbar();

      this.#navbarControls[0].classList.add("hidden");
      this.#navbarControls[1].classList.remove("hidden");
    });

    this.#navbarControls[1].addEventListener("click", () => {
      this.closeNavbar(true);
    });

    window.addEventListener("hashchange", (e) => {
      this.closeNavbar(true);
      this.navigate(
        this.getHash(e.oldURL),
        this.getHash(e.newURL),
      );
    });
  }

  handleClick(e) {
    if (!this.#isActive)
      return;

    if (e.target.id === "overlay")
      this.closeNavbar(true);
  }

  handleKeyUp(e) {
    if (!this.#isActive)
      return;

    if (e.key === "Escape")
      this.closeNavbar(true);
  }

  getHash(url) {
    let hashIndex = url.indexOf("#");

    if (hashIndex === -1)
      return "";

    return url.substring(hashIndex + 1);
  }

  closeNavbar(updateStyles) {
    this.#isActive = false;
    this.#overlayController.deactivate();
    let navbarNav = this.#navbar.parentElement;
    navbarNav.style.marginLeft = `-${navbarNav.clientWidth}px`;

    if (!updateStyles)
        return;

    this.#navbarControls[0].classList.remove("hidden");
    this.#navbarControls[1].classList.add("hidden");
  }

  openNavbar() {
    this.#isActive = true;
    this.#overlayController.activate();
    let navbarNav = this.#navbar.parentElement;
    navbarNav.style.marginLeft = 0;
  }

  navigate(oldId, newId) {
    this.updateStyles(oldId ?? newId, newId);
  }

  updateStyles(oldId, newId) {
    let classListSvg = [
      "bg-cosmic",
      "dark:bg-lilac",
      "fill-gray-300",
      "dark:fill-gray-800",
    ];
    let classListText = [
      "bg-cosmic",
      "dark:bg-lilac",
      "text-gray-300",
      "dark:text-gray-800",
    ];

    for (const li of this.#navbar.children) {
      let a = li.getElementsByTagName("a")[0];
      let aHash = a.hash.substring(1);
      let classList = a.getElementsByTagName("svg")[0]
        ? classListSvg
        : classListText;

      if (aHash == newId) li.classList.add(...classList);
      else if (aHash == oldId) li.classList.remove(...classList);
    }

    for (const main of this.#contents) {
      if (main.id == newId) main.classList.remove("hidden");
      else if (main.id == oldId) main.classList.add("hidden");
    }
  }
}

export { Router };
