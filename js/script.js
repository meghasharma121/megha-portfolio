console.log("Welcome to Megha's Portfolio!");
// SELECT WEBSITE SECTIONS
const sections = document.querySelectorAll(
  ".about, .skills, .projects, .contact",
);

// OBSERVE SECTIONS
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal", "active");
      observer.unobserve(entry.target);
    }
  });
});

// OBSERVE EACH SECTION
sections.forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});
// CONTINUOUS CODE TYPING ANIMATION

const codeLines = document.querySelectorAll(".editor-content p");

const animatedNodes = [];

codeLines.forEach((line) => {
  const numberSpan = line.querySelector(":scope > span:first-child");

  const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    const node = walker.currentNode;

    if (!numberSpan.contains(node) && node.nodeValue.length > 0) {
      animatedNodes.push({
        node: node,
        text: node.nodeValue,
      });

      node.nodeValue = "";
    }
  }
});

let currentNode = 0;
let currentChar = 0;
let isDeleting = false;

function typeCode() {
  if (!isDeleting) {
    if (currentNode >= animatedNodes.length) {
      setTimeout(() => {
        isDeleting = true;
        currentNode = animatedNodes.length - 1;
        currentChar = animatedNodes[currentNode].text.length;
        typeCode();
      }, 1000);

      return;
    }

    const item = animatedNodes[currentNode];

    item.node.nodeValue = item.text.slice(0, currentChar + 1);

    currentChar++;

    if (currentChar >= item.text.length) {
      currentNode++;
      currentChar = 0;
    }

    setTimeout(typeCode, 45);
  } else {
    if (currentNode < 0) {
      setTimeout(() => {
        isDeleting = false;
        currentNode = 0;
        currentChar = 0;
        typeCode();
      }, 500);

      return;
    }

    const item = animatedNodes[currentNode];

    item.node.nodeValue = item.text.slice(0, currentChar - 1);

    currentChar--;

    if (currentChar <= 0) {
      item.node.nodeValue = "";
      currentNode--;

      if (currentNode >= 0) {
        currentChar = animatedNodes[currentNode].text.length;
      }
    }

    setTimeout(typeCode, 25);
  }
}

// START WHEN PROJECTS SECTION IS VISIBLE

const projectsSection = document.querySelector(".projects");

const typingObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      typingObserver.unobserve(entry.target);
      typeCode();
    }
  });
});

typingObserver.observe(projectsSection);
// ACTIVE NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

const pageSections = document.querySelectorAll(
  "#home, #about, #skills, #projects, #contact",
);

function updateActiveNav() {
  let currentSection = "";

  pageSections.forEach((section) => {
    const sectionTop = section.offsetTop;

    if (window.scrollY >= sectionTop - 160) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`,
    );
  });
}

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

// SHOW BUTTON ON SCROLL
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

// SCROLL TO TOP ON CLICK
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// WELCOME INTRO FUNCTIONALITY

const welcomeScreen = document.getElementById("welcomeScreen");
const enterPortfolio = document.getElementById("enterPortfolio");
const skipIntro = document.getElementById("skipIntro");

// CHECK IF INTRO WAS ALREADY SEEN
if (sessionStorage.getItem("portfolioIntroSeen") === "true") {
  welcomeScreen.classList.add("hide");
} else {
  document.body.style.overflow = "hidden";
}

// CLOSE WELCOME SCREEN
function closeWelcomeScreen() {
  welcomeScreen.classList.add("hide");

  document.body.style.overflow = "";

  sessionStorage.setItem("portfolioIntroSeen", "true");
}

// EXPLORE BUTTON
enterPortfolio.addEventListener("click", closeWelcomeScreen);

// SKIP BUTTON
skipIntro.addEventListener("click", closeWelcomeScreen);
