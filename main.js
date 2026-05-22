document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. Hiệu ứng Fade-up khi cuộn trang
  // ==========================================
  const elements = document.querySelectorAll(".fade-up");
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.forEach((el) => {
    observer.observe(el);
  });

  // ==========================================
  // 2. Xử lý Logic Accordion (Section 2)
  // ==========================================
  const accHeaders = document.querySelectorAll(".acc-header");

  const initActiveBody = document.querySelector(".acc-item.active .acc-body");
  if (initActiveBody) {
    initActiveBody.style.maxHeight = initActiveBody.scrollHeight + "px";
  }

  accHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const currentItem = this.parentElement;
      const isActive = currentItem.classList.contains("active");

      document.querySelectorAll(".acc-item").forEach((item) => {
        item.classList.remove("active");
        item.querySelector(".acc-body").style.maxHeight = null;
        item.querySelector(".acc-icon").textContent = "+";
      });

      if (!isActive) {
        currentItem.classList.add("active");
        const body = currentItem.querySelector(".acc-body");
        body.style.maxHeight = body.scrollHeight + "px";
        currentItem.querySelector(".acc-icon").textContent = "-";
      }
    });
  });

  // ==========================================
  // 3. Xử lý chuyển trạng thái Tab Menu (Section 3)
  // ==========================================
  const s3Menus = document.querySelectorAll(".s3-nav-menu");

  s3Menus.forEach((menu) => {
    const navItems = menu.querySelectorAll(".nav-item");

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        // Xóa class active ở tất cả các nút trong menu đó
        navItems.forEach((btn) => btn.classList.remove("active"));
        // Thêm class active vào nút vừa click
        item.classList.add("active");
      });
    });
  });
});
