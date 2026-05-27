(function () {
  const footerTemplate = `
    <div class="footer-inner">
      <div>
        <a class="logo footer-logo" href="./index.html">TRIPDOC</a>
        <p class="footer-tagline">Квизы, поездки<br>и встречи<br>для врачей</p>
      </div>
      <nav aria-label="Меню в подвале">
        <h2>Меню</h2>
        <a href="./quizzes.html">Квизы</a>
        <a href="./trips.html">Поехать вместе</a>
        <a href="./index.html#community">Комьюнити</a>
        <a href="./index.html#about">О проекте</a>
        <span>Наш мерч <small>Coming soon</small></span>
      </nav>
      <div class="footer-contact">
        <h2>Контакты</h2>
        <p>Остались вопросы — пишите</p>
        <a href="https://t.me/" rel="nofollow">Telegram <span>↗</span></a>
        <a href="mailto:tripdoc@example.ru">Написать нам <span>@</span></a>
      </div>
      <div class="footer-bottom">
        <span>© 2026 TRIPDOC</span>
        <a href="#">Политика конфиденциальности</a>
        <a href="#">Пользовательское соглашение</a>
        <a href="#">Политика обработки персональных данных</a>
      </div>
    </div>
  `;

  document.querySelectorAll(".compact-footer").forEach((footer) => {
    footer.innerHTML = footerTemplate;
  });

  const menuToggle = document.querySelector(".menu-toggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  function revealVisibleItems() {
    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.08 && rect.bottom > -80) {
        item.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => observer.observe(item));
    revealVisibleItems();
    requestAnimationFrame(revealVisibleItems);
    setTimeout(revealVisibleItems, 80);
    setTimeout(revealVisibleItems, 360);
    window.addEventListener("scroll", revealVisibleItems, { passive: true });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  let activeModal = null;
  let lastFocus = null;

  function getModal(id) {
    return document.getElementById(id);
  }

  function openModal(id) {
    const modal = getModal(id);
    if (!modal) return;
    closeModal();
    lastFocus = document.activeElement;
    activeModal = modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    const focusable = modal.querySelector("button, a, input, textarea, select");
    if (focusable) focusable.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.classList.remove("is-open");
    activeModal.setAttribute("aria-hidden", "true");
    activeModal = null;
    document.body.classList.remove("no-scroll");
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", (event) => {
    const openButton = event.target.closest("[data-modal]");
    if (openButton) {
      openModal(openButton.getAttribute("data-modal"));
      return;
    }

    const switchButton = event.target.closest("[data-switch-modal]");
    if (switchButton) {
      openModal(switchButton.getAttribute("data-switch-modal"));
      return;
    }

    if (event.target.closest("[data-close]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  document.querySelectorAll("form[data-success]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      openModal(form.getAttribute("data-success"));
      form.reset();
    });
  });

  document.querySelectorAll(".load-more").forEach((button) => {
    button.addEventListener("click", () => {
      button.textContent = "Все ближайшие события уже показаны";
      button.disabled = true;
    });
  });

  document.querySelectorAll("[data-ott-search]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.dispatchEvent(
        new CustomEvent("tripdoc:travel-search", {
          bubbles: true,
          detail: Object.fromEntries(new FormData(form).entries()),
        })
      );
    });
  });
})();
