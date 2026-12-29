const myInfo = {
  phone: "01200252518",
  linkedin: "https://www.linkedin.com/in/ahmed-fawze-bb7079388/",
  github: "https://github.com/Ahmedfawzey111?tab=repositories"
};

const phone = myInfo.phone.replace(/\D/g, "").replace(/^00/, "").replace(/^0/, "20");

const links = {
  whatsapp: phone && `https://wa.me/${phone}`,
  linkedin: myInfo.linkedin,
  github: myInfo.github
};

const message = document.querySelector(".message");

document.querySelectorAll("[data-link]").forEach((link) => {
  const url = links[link.dataset.link];

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      message.textContent = "This link is not added yet.";
    });
  }
});

const themeButton = document.querySelector(".theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "light" ? "Dark mode" : "Light mode";
  localStorage.setItem("theme", theme);
}

themeButton.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});

setTheme(localStorage.getItem("theme") || "dark");

const job = document.querySelector(".job");
const jobText = job.textContent;

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let index = 0;
  job.textContent = "";

  const typing = setInterval(() => {
    index += 1;
    job.textContent = jobText.slice(0, index);

    if (index >= jobText.length) {
      clearInterval(typing);
    }
  }, 90);
}

document.querySelector(".year").textContent = new Date().getFullYear();
