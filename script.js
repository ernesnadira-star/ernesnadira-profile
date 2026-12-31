
document.addEventListener("DOMContentLoaded", () => {

  // ===================================
  // 1. MOBILE NAVIGATION
  // ===================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");

  function closeMenu() {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  });

  navItems.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu with Escape
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });


  // ===================================
  // 2. TYPING ANIMATION
  // ===================================

  const typingText = document.getElementById("typingText");

  const words = [
    "technology.",
    "creativity.",
    "photography.",
    "design.",
    "innovation."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      typingText.textContent =
        currentWord.substring(0, charIndex + 1);

      charIndex++;

      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
      }

    } else {
      typingText.textContent =
        currentWord.substring(0, charIndex - 1);

      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeEffect, deleting ? 45 : 95);
  }

  if (typingText) {
    typeEffect();
  }


  // ===================================
  // 3. SCROLL REVEAL ANIMATION
  // ===================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach(element => {
      observer.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // ===================================
  // 4. PORTFOLIO FILTER
  // ===================================

  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      // Active button
      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      portfolioItems.forEach(item => {

        const category = item.dataset.category;

        const shouldShow =
          filter === "all" || category === filter;

        item.classList.toggle("hide", !shouldShow);

      });

    });

  });


  // ===================================
  // 5. IMAGE LIGHTBOX
  // ===================================

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  const lightboxTriggers = document.querySelectorAll("[data-lightbox]");

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.classList.remove("no-scroll");
  }

  lightboxTriggers.forEach(trigger => {

    trigger.addEventListener("click", event => {

      event.preventDefault();

      lightboxImage.src = trigger.href;
      lightboxImage.alt =
        trigger.closest(".portfolio-item")
          ?.querySelector("img")?.alt || "Portfolio image";

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");

    });

  });

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });


  // ===================================
  // 6. ACTIVE NAVIGATION ON SCROLL
  // ===================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            navItems.forEach(link => {
              link.classList.remove("active");

              if (
                link.getAttribute("href") ===
                "#" + entry.target.id
              ) {
                link.classList.add("active");
              }
            });

          }

        });

      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // ===================================
  // 7. CURRENT YEAR
  // ===================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // ===================================
  // 8. IMAGE ERROR FALLBACK
  // ===================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {
      img.style.opacity = "0.25";
      img.alt = "Image unavailable - please replace image";
    });

  });

});


// IMAGE LIGHTBOX

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("lightboxClose");
const prevImage = document.getElementById("lightboxPrev");
const nextImage = document.getElementById("lightboxNext");

let currentImages = [];
let currentIndex = 0;

function showLightboxImage(index) {
  currentIndex = index;

  const image = currentImages[currentIndex];

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;

  lightboxCaption.textContent = image.caption;
}

// Ambil semua gambar portfolio
document.querySelectorAll(".portfolio-item img").forEach((img) => {

  img.addEventListener("click", () => {

    currentImages = Array.from(
      document.querySelectorAll(".portfolio-item img")
    ).map((image) => ({
      src: image.src,
      alt: image.alt,
      caption:
        image.closest(".portfolio-item")
        ?.querySelector("h3")?.textContent || image.alt
    }));

    currentIndex = currentImages.findIndex(
      image => image.src === img.src
    );

    showLightboxImage(currentIndex);

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

  });

});

// Tombol tutup
function hideLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", hideLightbox);

// Klik background untuk menutup
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    hideLightbox();
  }
});

// Gambar sebelumnya
prevImage.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + currentImages.length)
    % currentImages.length;

  showLightboxImage(currentIndex);
});

// Gambar berikutnya
nextImage.addEventListener("click", () => {
  currentIndex =
    (currentIndex + 1) % currentImages.length;

  showLightboxImage(currentIndex);
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {

  if (!lightbox.classList.contains("active")) return;

  if (e.key === "Escape") {
    hideLightbox();
  }

  if (e.key === "ArrowRight") {
    nextImage.click();
  }

  if (e.key === "ArrowLeft") {
    prevImage.click();
  }

});

// ==========================================
// NANAS STUDIO - DETAIL LAYANAN
// ==========================================

const nanasServices = {
  cv: {
    title: "CV & Resume",
    price: "Rp35.000",
    description: "Pembuatan CV profesional dengan desain menarik dan rapi."
  },

  ppt: {
    title: "PowerPoint",
    price: "Rp30.000 - 80.000",
    description: "Pembuatan presentasi dengan tampilan menarik dan terstruktur max 50 slide."
  },

  design: {
    title: "Desain Kreatif",
    price: "Rp25.000 - 35.000",
    description: "Layanan desain poster, konten sosial media, dan kebutuhan visual."
  },

  web: {
    title: "Web Sederhana without login",
    price: "Rp50.000 - 70.000",
    description: "Pembuatan website sederhana dengan tampilan menarik max 5 halaman."
  }
};

const nanasDetailButtons = document.querySelectorAll("[data-service]");
const nanasDetailPanel = document.getElementById("nanasDetailPanel");

nanasDetailButtons.forEach(button => {
  button.addEventListener("click", () => {
    const service = nanasServices[button.dataset.service];

    if (!service || !nanasDetailPanel) return;

    document.getElementById("nanasDetailTitle").textContent = service.title;
    document.getElementById("nanasDetailPrice").textContent = service.price;
    document.getElementById("nanasDetailDescription").textContent = service.description;

    nanasDetailPanel.hidden = false;
    nanasDetailPanel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

const nanasClose = document.getElementById("nanasDetailClose");

if (nanasClose) {
  nanasClose.addEventListener("click", () => {
    nanasDetailPanel.hidden = true;
  });
}

// ==========================================
// NANAS STUDIO - ORDER & TANYA
// ==========================================

const nanasOrderBtn = document.getElementById("nanasOrderBtn");
const nanasQuestionBtn = document.getElementById("nanasQuestionBtn");

const nanasInstagram = "https://ig.me/m/ynz.io";

let nanasStatus = document.createElement("p");
nanasStatus.style.color = "#f6c945";
nanasStatus.style.marginTop = "15px";

if (nanasDetailPanel) {
  nanasDetailPanel.appendChild(nanasStatus);
}

function nanasSendMessage(type) {
  const serviceTitle = document.getElementById("nanasDetailTitle");

  if (!serviceTitle) return;

  const serviceName = serviceTitle.textContent.trim();

  const message = type === "order"
    ? `Halo NANAS STUDIO! Saya ingin order layanan ${serviceName}. Boleh minta informasi lebih lanjut?`
    : `Halo NANAS STUDIO! Saya ingin bertanya mengenai layanan ${serviceName}.`;

  // Salin pesan
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(message)
      .then(() => {
        nanasStatus.textContent = "✓ Pesan berhasil disalin! Tempel di DM Instagram.";
      })
      .catch(() => {
        nanasStatus.textContent = "Silakan salin pesan ini: " + message;
      });
  } else {
    nanasStatus.textContent = "Salin pesan ini: " + message;
  }

  // Buka Instagram
  window.open(nanasInstagram, "_blank");
}

if (nanasOrderBtn) {
  nanasOrderBtn.addEventListener("click", () => {
    nanasSendMessage("order");
  });
}

if (nanasQuestionBtn) {
  nanasQuestionBtn.addEventListener("click", () => {
    nanasSendMessage("question");
  });
}