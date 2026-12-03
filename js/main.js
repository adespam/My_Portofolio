document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initProfilePhoto();
  initProjectFilter();
  initCertificateModal();
  initCopyEmail();
  initContactForm();
});

function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (!navToggle || !navMenu) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 130;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${sectionId}`;
          link.classList.toggle("active", isActive);
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavigation, { passive: true });
  updateActiveNavigation();
}

function initProfilePhoto() {
  const photoInput = document.getElementById("photoInput");
  const profilePreview = document.getElementById("profilePreview");

  if (!photoInput || !profilePreview) {
    return;
  }

  photoInput.addEventListener("change", (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = (readerEvent) => {
      profilePreview.src = readerEvent.target.result;
      showToast("Foto profil berhasil diperbarui.");
    };

    fileReader.readAsDataURL(selectedFile);
  });
}

function initProjectFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove("active");
      });

      button.classList.add("active");

      projectCards.forEach((card) => {
        const isMatch =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        card.classList.toggle("hidden", !isMatch);
      });
    });
  });
}

function initCertificateModal() {
  const certificateCards = document.querySelectorAll(".cert-card");
  const modal = document.getElementById("certModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalVisual = document.getElementById("modalVisual");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDesc");

  if (!modal || !modalBackdrop || !modalClose || !modalVisual) {
    return;
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  certificateCards.forEach((card) => {
    card.addEventListener("click", () => {
      const certificateImage = card.querySelector(".cert-thumb img");

      modalVisual.innerHTML = "";

      if (certificateImage) {
        const enlargedImage = certificateImage.cloneNode(true);
        enlargedImage.removeAttribute("width");
        enlargedImage.removeAttribute("height");
        modalVisual.appendChild(enlargedImage);
      } else {
        const certificatePreview = card.querySelector(".cert-thumb");
        modalVisual.innerHTML = certificatePreview?.innerHTML ?? "";
      }

      modalMeta.textContent = `${card.dataset.issuer} • ${card.dataset.year}`;
      modalTitle.textContent = card.dataset.title;
      modalDescription.textContent = card.dataset.desc;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modalClose.focus();
    });
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

function initCopyEmail() {
  const copyEmailButton = document.getElementById("copyEmailBtn");

  if (!copyEmailButton) {
    return;
  }

  copyEmailButton.addEventListener("click", async () => {
    const emailAddress = copyEmailButton.dataset.email;

    try {
      await navigator.clipboard.writeText(emailAddress);
      showToast("Alamat email berhasil disalin.");
    } catch (error) {
      showToast(`Email: ${emailAddress}`);
    }
  });
}

function initContactForm() {
  const contactForm = document.getElementById("contactForm");

  if (!contactForm) {
    return;
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const senderName = document.getElementById("senderName")?.value.trim() || "Pengunjung";
    showToast(`Terima kasih, ${senderName}. Pesan Anda telah dicatat.`);
    contactForm.reset();
  });
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
