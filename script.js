document.addEventListener("DOMContentLoaded", () => {
  const WA_NUMBER = "6281249332945";

  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Hero Promotional Carousel
  const promoCarousel = document.getElementById("promoCarousel");
  const carouselTrack = document.getElementById("carouselTrack");
  const carouselDots = document.querySelectorAll(".carousel-dot");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");

  if (promoCarousel && carouselTrack && carouselDots.length > 0) {
    let currentSlide = 0;
    const totalSlides = carouselDots.length;
    let autoTimer = null;

    const goToSlide = (index) => {
      currentSlide = (index + totalSlides) % totalSlides;
      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      carouselDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
      });
    };

    const startAuto = () => {
      stopAuto();
      autoTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
    };

    const stopAuto = () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(currentSlide - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(currentSlide + 1);
        startAuto();
      });
    }

    carouselDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        goToSlide(idx);
        startAuto();
      });
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    promoCarousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    promoCarousel.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
        startAuto();
      }
    }, { passive: true });

    promoCarousel.addEventListener("mouseenter", stopAuto);
    promoCarousel.addEventListener("mouseleave", startAuto);
    startAuto();
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Header unified search/ask bar -> WhatsApp
  const headerSearchForm = document.getElementById("headerSearchForm");
  if (headerSearchForm) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = document.getElementById("headerQuery").value.trim();
      const topic = document.getElementById("headerTopic").value;
      const text = query
        ? `Halo Rusty Comp, saya ingin tanya (${topic}): ${query}`
        : `Halo Rusty Comp, saya ingin konsultasi mengenai ${topic}.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });
  }

  // Service filter tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const serviceCards = document.querySelectorAll(".service-card");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      serviceCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Interactive Branch Switcher
  const branchData = {
    cabang2: {
      status: "Cabang 2 • Buka 24 Jam",
      code: "Plus Code: 3C3V+M2 Balong",
      title: "RUSTY COMP 2",
      address: "RT.02/RW.02, Dukuh Sumberagung, Balong, Kec. Balong, Kabupaten Ponorogo, Jawa Timur 63461",
      hours: "Buka 24 Jam (Setiap Hari)",
      services: "Service Laptop, Service HP, Jual Beli & Antar Jemput",
      mapUrl: "https://maps.app.goo.gl/ZRMxJnCqZnB6HEp99",
      waText: "Halo Rusty Comp 2 (Balong), saya ingin konsultasi atau ke lokasi.",
      embedUrl: "https://maps.google.com/maps?q=-7.9458365,111.4425603&z=16&output=embed",
    },
    pusat: {
      status: "Pusat • Rating Google 4.5 ★",
      code: "Plus Code: 3FMC+HW Ngabar",
      title: "Rusty Comp (Ngabar, Siman)",
      address: "Jl. Wali Songo No.122, Dusun II, Ngabar, Kec. Siman, Kabupaten Ponorogo, Jawa Timur 63471",
      hours: "08.00 – 21.00 WIB (Setiap Hari)",
      services: "Service Laptop & HP, Upgrade SSD/RAM, Jual Beli & Antar Jemput",
      mapUrl: "https://www.google.com/maps/place/Rusty+Comp/@-7.9161202,111.4722814,17z",
      waText: "Halo Rusty Comp Pusat (Ngabar, Siman), saya ingin konsultasi service.",
      embedUrl: "https://maps.google.com/maps?q=-7.9161202,111.4722814&z=16&output=embed",
    },
  };

  const branchTabs = document.querySelectorAll(".branch-tab");
  branchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const data = branchData[tab.dataset.branch];
      if (!data) return;

      branchTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      document.getElementById("branchStatusPill").textContent = data.status;
      document.getElementById("branchPlusCode").textContent = data.code;
      document.getElementById("branchTitle").textContent = data.title;
      document.getElementById("branchAddress").textContent = data.address;
      document.getElementById("branchHours").textContent = data.hours;
      document.getElementById("branchServices").textContent = data.services;
      document.getElementById("branchMapLink").href = data.mapUrl;
      document.getElementById("branchWaLink").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(data.waText)}`;
      document.getElementById("branchMapFrame").src = data.embedUrl;
    });
  });

  // Bottom Quick WhatsApp Form
  const quickWaForm = document.getElementById("quickWaForm");
  if (quickWaForm) {
    quickWaForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("qfName").value.trim();
      const service = document.getElementById("qfService").value;
      const branch = document.getElementById("qfBranch").value;
      const note = document.getElementById("qfNote").value.trim();

      const message = [
        "Halo Rusty Comp, saya ingin konsultasi:",
        `• Nama: ${name}`,
        `• Kebutuhan: ${service}`,
        `• Cabang: ${branch}`,
        `• Detail/Keluhan: ${note}`,
      ].join("\n");

      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
  }

  // Copy WhatsApp number
  const copyWaBtn = document.getElementById("copyWaBtn");
  if (copyWaBtn) {
    copyWaBtn.addEventListener("click", async () => {
      const phone = copyWaBtn.dataset.phone || "081249332945";
      const original = copyWaBtn.textContent;
      try {
        await navigator.clipboard.writeText(phone);
        copyWaBtn.textContent = "Tersalin!";
      } catch {
        copyWaBtn.textContent = phone;
      }
      setTimeout(() => {
        copyWaBtn.textContent = original;
      }, 1800);
    });
  }
});
