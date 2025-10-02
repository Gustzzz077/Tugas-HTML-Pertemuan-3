document.addEventListener("DOMContentLoaded", function() {
  // cari semua tombol dropdown
  document.querySelectorAll(".dropbtn").forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      let menu = this.nextElementSibling;

      // tutup semua menu lain
      document.querySelectorAll(".dropdown-menu").forEach(m => {
        if (m !== menu) m.style.display = "none";
      });

      // toggle menu ini
      menu.style.display = (menu.style.display === "block") ? "none" : "block";
    });
  });

  // klik di luar menu → tutup semua
  document.addEventListener("click", function(e) {
    if (!e.target.closest(".dropdown")) {
      document.querySelectorAll(".dropdown-menu").forEach(m => m.style.display = "none");
    }
  });
});