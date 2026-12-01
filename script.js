
// ==============================
// NOVA WIKI — INTERACTIONS
// ==============================

document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const loader = document.getElementById("loader");
  const header = document.getElementById("header");
  const progress = document.getElementById("headerProgress");
  const backToTop = document.getElementById("backToTop");

  const searchTrigger = document.getElementById("searchTrigger");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");
  const searchClose = document.getElementById("searchClose");
  const searchResults = document.getElementById("searchResults");

  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  const shareBtn = document.getElementById("shareBtn");
  const likeBtn = document.getElementById("likeBtn");

  // ==============================
  // LOADING SCREEN
  // ==============================

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 700);
  });

  // ==============================
  // SCROLL EFFECTS
  // ==============================

  function handleScroll() {

    const scrollTop = window.scrollY;

    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = documentHeight > 0
      ? (scrollTop / documentHeight) * 100
      : 0;

    progress.style.width = percentage + "%";

    // Header effect
    if (scrollTop > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Back to top
    if (scrollTop > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();

  // ==============================
  // BACK TO TOP
  // ==============================

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ==============================
  // REVEAL ANIMATIONS
  // ==============================

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==============================
  // ACTIVE NAVIGATION
  // ==============================

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const id = entry.target.id;

        navLinks.forEach(link => {
          link.classList.remove("active");

          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });

      }

    });

  }, {
    rootMargin: "-25% 0px -65% 0px"
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // ==============================
  // TABLE OF CONTENT
  // ==============================

  const tocLinks = document.querySelectorAll(".toc-link");

  const articleSections = document.querySelectorAll(".article-block[id]");

  const tocObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        tocLinks.forEach(link => {
          link.classList.remove("active");
        });

        const currentLink = document.querySelector(
          `.toc-link[href="#${entry.target.id}"]`
        );

        if (currentLink) {
          currentLink.classList.add("active");
        }

      }

    });

  }, {
    rootMargin: "-20% 0px -65% 0px"
  });

  articleSections.forEach(section => {
    tocObserver.observe(section);
  });

  // ==============================
  // MOBILE MENU
  // ==============================

  menuToggle.addEventListener("click", () => {

    nav.classList.toggle("open");

    menuToggle.classList.toggle("active");

  });

  navLinks.forEach(link => {

    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
    });

  });

  document.addEventListener("click", (event) => {

    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
    }

  });

  // ==============================
  // DARK / LIGHT MODE
  // ==============================

  const savedTheme = localStorage.getItem("nova-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀";
  } else {
    themeToggle.textContent = "◐";
  }

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "☀" : "◐";

    localStorage.setItem(
      "nova-theme",
      isLight ? "light" : "dark"
    );

  });

  // ==============================
  // SEARCH SYSTEM
  // ==============================

  const searchData = [

    {
      title: "نیکولا تسلا",
      description: "زندگی، اختراعات و دستاوردهای تسلا",
      category: "زندگی‌نامه",
      keywords: "تسلا نیکولا برق مخترع موتور",
      target: "article"
    },

    {
      title: "کودکی نیکولا تسلا",
      description: "خانواده و دوران کودکی",
      category: "زندگی‌نامه",
      keywords: "کودکی خانواده تولد اسمیلجان",
      target: "childhood"
    },

    {
      title: "تحصیلات تسلا",
      description: "تحصیلات و مسیر علمی",
      category: "تاریخ",
      keywords: "دانشگاه مهندسی گراتس پلی تکنیک",
      target: "education"
    },

    {
      title: "مهاجرت به آمریکا",
      description: "آغاز زندگی تسلا در آمریکا",
      category: "تاریخ",
      keywords: "آمریکا نیویورک مهاجرت ادیسون",
      target: "america"
    },

    {
      title: "جنگ جریان‌ها",
      description: "رقابت AC و DC",
      category: "علم",
      keywords: "جریان متناوب مستقیم ac dc برق",
      target: "war"
    },

    {
      title: "اختراعات تسلا",
      description: "موتور القایی، سیم‌پیچ و کنترل رادیویی",
      category: "فناوری",
      keywords: "اختراع موتور سیم پیچ رادیو کنترل",
      target: "inventions"
    },

    {
      title: "برج واردنکلیف",
      description: "پروژه انتقال بی‌سیم تسلا",
      category: "فناوری",
      keywords: "برج واردنکلیف انتقال انرژی بی سیم",
      target: "wardenclyffe"
    },

    {
      title: "شخصیت تسلا",
      description: "سبک زندگی و ویژگی‌های شخصی",
      category: "زندگی‌نامه",
      keywords: "شخصیت عادت زندگی ذهن",
      target: "personality"
    },

    {
      title: "مرگ نیکولا تسلا",
      description: "سال‌های پایانی زندگی",
      category: "تاریخ",
      keywords: "مرگ هتل نیویورکر 1943",
      target: "death"
    },

    {
      title: "میراث تسلا",
      description: "تأثیر او بر فناوری مدرن",
      category: "علم",
      keywords: "میراث فناوری آینده برق",
      target: "legacy"
    }

  ];

  function openSearch() {

    searchOverlay.classList.add("open");

    setTimeout(() => {
      searchInput.focus();
    }, 150);

  }

  function closeSearch() {

    searchOverlay.classList.remove("open");
    searchInput.value = "";

    searchResults.innerHTML = `
      <div class="search-hint">
        برای جستجو، نام یک موضوع را تایپ کن.
      </div>
    `;

  }

  searchTrigger.addEventListener("click", openSearch);

  searchClose.addEventListener("click", closeSearch);

  searchOverlay.addEventListener("click", (event) => {

    if (event.target === searchOverlay) {
      closeSearch();
    }

  });

  // Search with keyboard
  document.addEventListener("keydown", (event) => {

    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();
      openSearch();
    }

    if (event.key === "Escape") {
      closeSearch();
    }

  });

  // Search logic
  searchInput.addEventListener("input", () => {

    const query = searchInput.value.trim().toLowerCase();

    if (!query) {

      searchResults.innerHTML = `
        <div class="search-hint">
          برای جستجو، نام یک موضوع را تایپ کن.
        </div>
      `;

      return;
    }

    const results = searchData.filter(item => {

      const text = (
        item.title +
        " " +
        item.description +
        " " +
        item.category +
        " " +
        item.keywords
      ).toLowerCase();

      return text.includes(query);

    });

    if (results.length === 0) {

      searchResults.innerHTML = `
        <div class="search-hint">
          موضوعی پیدا نشد. عبارت دیگری امتحان کن.
        </div>
      `;

      return;
    }

    searchResults.innerHTML = results.map(item => `

      <div class="search-result" data-target="${item.target}">

        <div>
          <h4>${item.title}</h4>
          <p>${item.description} · ${item.category}</p>
        </div>

        <span>↗</span>

      </div>

    `).join("");

  });

  // Click search result
  searchResults.addEventListener("click", (event) => {

    const result = event.target.closest(".search-result");

    if (!result) return;

    const target = result.dataset.target;

    closeSearch();

    setTimeout(() => {

      const element = document.getElementById(target);

      if (element) {

        element.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    }, 200);

  });

  // ==============================
  // SHARE ARTICLE
  // ==============================

  shareBtn.addEventListener("click", async () => {

    const shareData = {
      title: "NOVA Wiki | نیکولا تسلا",
      text: "داستان زندگی نیکولا تسلا را در NOVA Wiki بخوان.",
      url: window.location.href
    };

    try {

      if (navigator.share) {

        await navigator.share(shareData);

      } else {

        await navigator.clipboard.writeText(window.location.href);

        shareBtn.textContent = "✓ لینک کپی شد";

        setTimeout(() => {
          shareBtn.textContent = "↗ اشتراک‌گذاری";
        }, 2000);

      }

    } catch (error) {

      console.log("Share cancelled or unavailable.");

    }

  });

  // ==============================
  // LIKE BUTTON
  // ==============================

  likeBtn.addEventListener("click", () => {

    likeBtn.classList.toggle("liked");

    if (likeBtn.classList.contains("liked")) {
      likeBtn.textContent = "♥ ممنون از نظرت";
    } else {
      likeBtn.textContent = "♡ مفید بود";
    }

  });

  // ==============================
  // SMOOTH SCROLL LINKS
  // ==============================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {

        event.preventDefault();

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

        return;
      }

      const targetElement = document.querySelector(targetId);

      if (targetElement) {

        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });

  // ==============================
  // CONSOLE
  // ==============================

  console.log(
    "%cNOVA WIKI",
    "color:#00D4FF;font-size:25px;font-weight:bold"
  );

  console.log(
    "%cKnowledge without limits.",
    "color:#A855F7;font-size:13px"
  );

});
