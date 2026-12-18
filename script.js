
document.addEventListener("DOMContentLoaded", function () {

  const languageButton = document.getElementById("language");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const backToTop = document.getElementById("backToTop");
  const progress = document.getElementById("scrollProgress");

  // LANGUAGE SYSTEM

  let currentLanguage = localStorage.getItem("mazen-language") || "ar";

  function setLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-en]").forEach(function (element) {
      element.textContent =
        language === "ar"
          ? element.getAttribute("data-ar")
          : element.getAttribute("data-en");
    });

    if (languageButton) {
      languageButton.textContent =
        language === "ar" ? "🌐 English" : "🌐 العربية";
    }

    if (menuToggle) {
      menuToggle.setAttribute(
        "aria-label",
        language === "ar" ? "فتح القائمة" : "Open menu"
      );
    }

    localStorage.setItem("mazen-language", language);
  }

  if (languageButton) {
    languageButton.addEventListener("click", function () {
      setLanguage(currentLanguage === "ar" ? "en" : "ar");
    });
  }

  setLanguage(currentLanguage);

  // MOBILE MENU

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("active");

      const opened = mainNav.classList.contains("active");

      menuToggle.setAttribute("aria-expanded", String(opened));
      menuToggle.textContent = opened ? "✕" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // SCROLL EFFECTS

  function updateScroll() {
    const scrollTop =
      document.documentElement.scrollTop || document.body.scrollTop;

    const totalHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    if (progress) {
      progress.style.width =
        (totalHeight > 0 ? (scrollTop / totalHeight) * 100 : 0) + "%";
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 400);
    }
  }

  window.addEventListener("scroll", updateScroll);
  updateScroll();

  // BACK TO TOP

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // REVEAL ANIMATIONS

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });
  }

  // CERTIFICATES LIGHTBOX

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");

  document.querySelectorAll(".cert-card").forEach(function (card) {
    card.addEventListener("click", function () {
      const imagePath = card.getAttribute("data-cert");

      if (lightbox && lightboxImage && imagePath) {
        lightboxImage.src = imagePath;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  function closeCertificate() {
    if (lightbox) {
      lightbox.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  if (closeLightbox) {
    closeLightbox.addEventListener("click", closeCertificate);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeCertificate();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeCertificate();
    }
  });

  // CURRENT YEAR

  document.querySelectorAll("footer").forEach(function (footer) {
    footer.innerHTML = footer.innerHTML.replace(
      "© 2026",
      "© " + new Date().getFullYear()
    );
  });

});
