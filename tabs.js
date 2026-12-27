// Shows one section at a time. Without JavaScript, all sections stay visible.
const tabs = [...document.querySelectorAll(".tabs a")];
const panels = tabs.map((tab) => document.querySelector(tab.hash));
const navLinks = document.querySelectorAll("nav a");

function show(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", i === index);
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
  navLinks.forEach((link) => {
    if (link.hash === tabs[index].hash) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

// Open the tab named in the address, such as #about. Otherwise open the first.
function showFromAddress() {
  const index = tabs.findIndex((tab) => tab.hash === location.hash);
  show(Math.max(index, 0));
  if (index >= 0) document.querySelector(".tabs").scrollIntoView({ block: "nearest" });
}

document.querySelector(".tabs").setAttribute("role", "tablist");
tabs.forEach((tab, i) => {
  tab.id = `tab-${tab.hash.slice(1)}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[i].id);
  panels[i].setAttribute("role", "tabpanel");
  panels[i].setAttribute("aria-labelledby", tab.id);

  tab.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.replaceState(null, "", tab.hash);
    show(i);
  });

  tab.addEventListener("keydown", (event) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) {
      if (event.key === " ") {
        event.preventDefault();
        tab.click();
      }
      return;
    }
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
});

window.addEventListener("hashchange", showFromAddress);
showFromAddress();
