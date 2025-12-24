// ^ Write your JavaScript code herevar secs =document.querySelectorAll("section")

document.documentElement.style.setProperty(
  "--color-primary",
  localStorage.getItem("primary")
);
document.documentElement.style.setProperty(
  "--color-secondary",
  localStorage.getItem("secondary")
);
document.documentElement.style.setProperty(
  "--color-accent",
  localStorage.getItem("accent")
);

// scroll sby
var links = document.querySelectorAll(".nav-links a");

var secs = document.querySelectorAll("section");
window.addEventListener("scroll", function () {
  var currentsec;
  for (var i = 0; i < secs.length; i++) {
    if (window.scrollY >= secs[i].offsetTop - 89) {
      currentsec = secs[i].id;
    }
  }

  for (var j = 0; j < links.length; j++) {
    links[j].classList.remove("active");

    if (links[j].getAttribute("href") == "#" + currentsec) {
      links[j].classList.add("active");
    }
  }
});

// go to hero section

var up = document.querySelector("#scroll-to-top");
var hero = document.querySelector("#hero-section");

window.addEventListener("scroll", function () {
  const sectionTop = hero.getBoundingClientRect().top;
  const sectionHeight = hero.offsetHeight;

  if (-1 * sectionTop >= sectionHeight / 2) {
    up.classList.remove("opacity-0", "invisible");
  } else {
    up.classList.add("opacity-0", "invisible");
  }
});

up.addEventListener("click", function () {
  const heroTop = hero.offsetTop;
  window.scrollTo({
    top: heroTop,
    behavior: "smooth",
  });
});

//  show , hide slider

var slid = document.querySelector("#settings-toggle");
var slider = document.querySelector("#settings-sidebar");
var closebtn = document.querySelector("#close-settings");
slid.addEventListener("click", function () {
  slider.classList.remove("translate-x-full");
  slid.style.right = "20rem";
});
closebtn.addEventListener("click", function () {
  slider.classList.add("translate-x-full");
  slid.style.right = "0";
});

// font family select

var fonts = document.querySelectorAll(".font-option");
console.log(fonts);
for (var i = 0; i < fonts.length; i++) {
  fonts[i].addEventListener("click", function () {
    for (var j = 0; j < fonts.length; j++) {
      fonts[j].classList.remove("active", "border-primary");
      fonts[j].classList.add("border-slate-200");
    }
    this.classList.add("active", "border-primary");
    this.classList.remove("border-slate-200");
    const font = this.dataset.font;

    document.body.style.fontFamily = font;

    localStorage.setItem("font", font);
  });
}

const saveFont = localStorage.getItem("font");
if (saveFont) {
  document.body.style.fontFamily = saveFont;

  for (var i = 0; i < fonts.length; i++) {
    if (fonts[i].dataset.font === saveFont) {
      fonts[i].classList.add("active", "border-primary");
      fonts[i].classList.remove("border-slate-200");
    }
  }
}
// navs and tabs

var tabs = document.querySelectorAll(".portfolio-item");
var btns = document.querySelectorAll(".portfolio-filter");

for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    const type = this.dataset.filter;
    for (let l = 0; l < btns.length; l++) {
      btns[l].classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "hover:shadow-lg",
        "hover:shadow-primary/50"
      );
    }
    this.classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50"
    );
    for (let j = 0; j < tabs.length; j++) {
      console.log();

      if (tabs[j].dataset.category === type || type === "all") {
        tabs[j].style.cssText =
          " opacity:1; transform: scale(1); display:block";
      } else {
        tabs[j].style.cssText =
          " opacity:0; transform: scale(0.8); display:none";
      }
    }
  });
}

// toggle dark /light mood

let toggleBtn = document.querySelector("#theme-toggle-button");

let html = document.querySelector("html");

if (localStorage.getItem("them") === "dark") {
  html.classList.add("dark");
  toggleBtn.setAttribute("aria-pressed", true);
}

toggleBtn.addEventListener("click", function () {
  html.classList.toggle("dark");

  const is_Dark = html.classList.contains("dark");
  toggleBtn.setAttribute("aria-pressed", is_Dark);

  localStorage.setItem("them", is_Dark ? "dark" : "light");
});

// change color

let colorbtns = document.querySelectorAll(".colorbtn");

for (let i = 0; i < colorbtns.length; i++) {
  colorbtns[i].addEventListener("click", function () {
    const primary = colorbtns[i].dataset.primary;
    const secondary = colorbtns[i].dataset.secondary;
    const accent = colorbtns[i].dataset.accent;

    colorbtns[i].classList.add("border-primary");
    colorbtns[i].classList.remove("border-slate-200");

    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);
    document.documentElement.style.setProperty("--color-accent", accent);

    localStorage.setItem("primary", primary);
    localStorage.setItem("secondary", secondary);
    localStorage.setItem("accent", accent);
  });
}
//    reset setting

let reset = document.querySelector("#reset-settings");

reset.addEventListener("click", function () {
  document.documentElement.style.setProperty("--color-primary", "#6366f1");
  document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
  document.documentElement.style.setProperty("--color-accent", "#a855f7");

  localStorage.setItem("primary", "#6366f1");
  localStorage.setItem("secondary", "#8b5cf6");
  localStorage.setItem("accent", "#a855f7");

  document.body.style.fontFamily = "tajawal";
  localStorage.setItem("font", "tajawal");
  for (var i = 0; i < fonts.length; i++) {
    if (fonts[i].dataset.font === "tajawal") {
      fonts[i].classList.add("active", "border-primary");
      fonts[i].classList.remove("border-slate-200");
    } else {
      fonts[i].classList.remove("active", "border-primary");
      fonts[i].classList.add("border-slate-200");
    }
  }

  slider.classList.add("translate-x-full");
  slid.style.right = "0";
});

// carsaul

let carousel = document.querySelector("#testimonials-carousel");
let left = document.querySelector("#next-testimonial");
let right = document.querySelector("#prev-testimonial");
let cards = document.querySelectorAll(".testimonial-card");
let indicators = document.querySelectorAll(".carousel-indicator");
let index = 0;
indicators[0].classList.add("bg-primary", "active");
indicators[0].classList.remove("bg-slate-400");

right.addEventListener("click", function () {
  index++;
  if (index === 1) {
    index = -3;
  }
  for (let i = 0; i < indicators.length; i++) {
    if (i === index * -1) {
      indicators[i].classList.add("bg-primary", "active");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
      indicators[i].classList.remove("bg-primary", "active");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
    }
  }

  carousel.style.cssText = `transform:translateX(${-405 * index}px)`;
  console.log(index);
  // indicators[index].classList.add("bg-accent")
});
left.addEventListener("click", function () {
  index--;
  if (index === -4) {
    index = 0;
  }
  console.log(index);
  for (let i = 0; i < indicators.length; i++) {
    if (i === index * -1) {
      indicators[i].classList.add("bg-primary", "active");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
      indicators[i].classList.remove("bg-primary", "active");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
    }
  }

  carousel.style.cssText = `transform:translateX(${-405 * index}px)`;
  // indicators[index].classList.add("bg-accent")
});
