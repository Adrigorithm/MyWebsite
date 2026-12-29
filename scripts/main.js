import { AssetLoader } from "./assetLoader.js";
import { ClickIndicator } from "./clickIndicator.js";
import { Configurator } from "./configurator.js";
import { Router } from "./router.js";
import { ToastSpawner } from "./toastSpawner.js";
import { Translator } from "./translator.js";
import { AutoTyper } from "./autoTyper.js";
import { AutoTyperConfiguration } from "./autoTyperConfiguration.js";
import { Slider } from "./slider.js";
import { SectionSwitcher } from "./sectionSwitcher.js";
import { Rng } from "./rng.js";
import { Emojiful } from "./emojiful.js";
import { Hinge } from "./hinge.js";
import { RecipeController } from "./recipes.js";
import { UtilityFocusToggler } from "./utilityFocusToggler.js";
import { OverlayController } from "./overlayController.js";

document.addEventListener("DOMContentLoaded", load);

let router = undefined;
let assetsLoader = undefined;
let clickIndicator = undefined;
let translator = undefined;
let configurator = undefined;
let activeLanguageButton = undefined;
let autoTyper = undefined;
let toastSpawner = undefined;
let sectionSwitcher = undefined;
let slidersServices = [];
let rng = undefined;
let emojiful = undefined;
let hinge = undefined;
let recipeController = undefined;
let utilityFocusToggler = undefined;
let overlayController = undefined;

setupTranslator();

function load() {
  setupOverlayController();
  setupRouter();
  setupAssetsLoader();
  setupConfigurator();
  setupActiveLanguageButton();
  setupAutoTyper();
  setupToastSpawner();

  if (router)
    setupSectionSwitcher();

  setupSliders();
  setupRng();
  setupEmojiful();
  // setupHinge();
  setupRecipes();
  setupUtilityFocusToggler();
  setupClickIndicator();
  setupClickEventHandler();
  setupKeyUpEventHandler();

  applyDependencies();
  applyDynamicText();
}

function setupRouter() {
  let navbar = document.getElementById("nav-main");

  if (!navbar)
    return;

  let navControls = document.getElementsByClassName("navControl");
  let contents = document.getElementsByClassName("page");

  router = new Router(navbar, navControls, contents, overlayController);

  router.setup();
  router.navigate(null, location.hash.substring(1));
}

function setupAssetsLoader() {
  let images = document.querySelectorAll("img[data-image]");

  if (images.length === 0)
    return;

  assetsLoader = new AssetLoader(images);
}

function setupClickIndicator() {
  let paw = document.getElementById("clickIndicator");

  clickIndicator = new ClickIndicator(paw);
}

function setupClickEventHandler() {
  document.addEventListener("click", (e) => {
    clickIndicator.handleClick(e);
    router.handleClick(e);
    emojiful.handleClick(e);
    configurator.handleClick(e);
  })
}

function setupKeyUpEventHandler() {
  document.addEventListener("keyup", (e) => {
    emojiful.handleKeyUp(e);
    router.handleKeyUp(e);
    configurator.handleKeyUp(e);
  });
}

function setupOverlayController() {
  overlayController = new OverlayController();
}

function setupTranslator() {
  translator = new Translator();

  translator.initialTranslate();
}

function setupConfigurator() {
  let configuratorElement = document.getElementById("configurator");
  let activateOnClickElements = document.getElementsByClassName("openConfig");

  configurator = new Configurator(
    configuratorElement,
    activateOnClickElements,
    translator,
    overlayController
  );
}

function setupActiveLanguageButton() {
  activeLanguageButton = document.getElementById("activeLanguage");
  configurator.setActiveLanguageButton(activeLanguageButton);
  configurator.updateActiveLanguageButton();
}

function setupAutoTyper() {
  let elements = document.getElementsByClassName("autoTyper");

  if (elements.length === 0)
    return;

  autoTyper = new AutoTyper([
    new AutoTyperConfiguration(
      ["softwareEngineer", "catCuddler", "cloudEngineer", "pentester"],
      translator,
      100,
      300,
      50,
      getAutoTyperElement(elements, "IDs"),
    ),
  ]);

  autoTyper.executeAll();
}

function getAutoTyperElement(elements, dataName) {
  for (const element of elements) {
    if (element.dataset.name === dataName) return element;
  }

  return null;
}

function setupToastSpawner() {
  toastSpawner = new ToastSpawner(translator);
}

function setupSectionSwitcher() {
  let aboutPage = document.getElementById("about");
  let switcher = aboutPage.getElementsByTagName("nav")[0];
  let sections = aboutPage.getElementsByTagName("section");

  sectionSwitcher = new SectionSwitcher(switcher, sections, []);
}

function setupSliders() {
  const sliders = document.getElementsByClassName("slider");

  for (let i = 0; i < sliders.length; i++) {
    const sliderElement = sliders.item(i);
    const sliderElementDataId = sliderElement.dataset.slider;
    const slider = new Slider(
      sliderElement,
      document.getElementById(`${sliderElementDataId}-previous`),
      document.getElementById(`${sliderElementDataId}-next`),
      document.getElementById(`${sliderElementDataId}-indicator`),
    );

    slider.setup();

    slidersServices.push(new Slider(slider));
  }
}

function setupRng() {
  let rngElement = document.getElementById("rng");

  if (!rngElement)
    return;

  rng = new Rng(
    rngElement.querySelector("#rngLowerBound"),
    rngElement.querySelector("#rngUpperBound"),
    rngElement.querySelector("#rngGenerate"),
    rngElement.querySelector("#rngClear"),
    rngElement.querySelector("#rngErrors"),
    rngElement.querySelector("#rngNumber"),
    translator,
  );
}

function setupEmojiful() {
  let emojifulElement = document.getElementById("emojiful");

  if (!emojifulElement)
    return;

  emojiful = new Emojiful(
    emojifulElement.querySelector("#emojifulContainer"),
    emojifulElement.querySelector("#emojifulGenerate"),
    emojifulElement.querySelector("#emojifulClear"),
    document.getElementById("emojiful-datapack-generator"),
    overlayController
  );
}

function setupHinge() {
  const hingeContainer = document.getElementById("hinge-container");

  if (!hingeContainer)
    return;

  hinge = new Hinge(hingeContainer, translator, toastSpawner);
}

function setupRecipes() {
  const recipeList = document.getElementById("recipes-list");
  const recipes = document.getElementsByClassName("recipe");

  recipeController = new RecipeController(recipeList, recipes, translator);
}

function setupUtilityFocusToggler() {
  const utils = document.getElementById("utils").children;

  utilityFocusToggler = new UtilityFocusToggler(utils, new URLSearchParams(location.search).get("utility"));
}

function applyDependencies() {
  configurator.setToastSpawner(toastSpawner);
}

function applyDynamicText() {
  let textNodes = document.getElementsByClassName("age");

  if (textNodes.length === 0)
    return;

  for (const node of textNodes) node.textContent = getAge();
}

function getAge() {
  let now = new Date();
  let birth = new Date(1998, 11, 4);
  let age = now.getFullYear() - birth.getFullYear();

  if (
    now.getMonth() < birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())
  )
    age -= 1;

  return age.toString();

  // let birth = Temporal.PlainDate.from("1998-12-04");
  // let now = Temporal.Now.plainDateISO();
  //
  // return birth.until(now, { largestUnit: "years" }).years;
}
