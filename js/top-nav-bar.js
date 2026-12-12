const currentPage = document.body.dataset.page;
const navigation = document.getElementById("site-navigation");

if (!navigation) {
  throw new Error('Missing element with id "site-navigation".');
}

const primaryLinks = [
  { label: "Info", href: "info.html", page: "info" },
  { label: "Module", href: "module1.html", page: "module" },
  { label: "Home", href: "index.html", page: "home" },
];

const moduleLinks = [
  { label: "Module 1", href: "module1.html", page: "module1" },
  { label: "Module 2", href: "module2.html", page: "module2" },
  { label: "Module 3", href: "module3.html", page: "module3" },
  { label: "Final", href: "quizzes/finalquiz.html", page: "finalquiz" },
];

function createLinkList(className, links, activePage) {
  const list = document.createElement("ul");
  list.className = className;

  links.forEach(({ label, href, page }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");

    link.href = href;
    link.textContent = label;

    if (page === activePage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }

    item.append(link);
    list.append(item);
  });

  return list;
}

const primaryActivePage = currentPage.startsWith("module")
  ? "module"
  : currentPage;
const primaryNavigation = document.createElement("nav");
primaryNavigation.setAttribute("aria-label", "Primary navigation");
primaryNavigation.append(
  createLinkList("horizontal", primaryLinks, primaryActivePage),
);
navigation.append(primaryNavigation);

if (currentPage.startsWith("module")) {
  const moduleNavigation = document.createElement("nav");
  moduleNavigation.setAttribute("aria-label", "Module navigation");
  moduleNavigation.append(
    createLinkList("vertical", moduleLinks, currentPage),
  );
  navigation.append(moduleNavigation);
}