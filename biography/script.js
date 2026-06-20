// NAVBAR Fade-in after 2.5 seconds on load
      window.addEventListener("load", () => {
        const navbar = document.getElementById("navbar");
        setTimeout(() => {
          navbar.classList.add("visible");
        }, 2500);
      });

      // Highlight nav links on click and on scroll
      const navLinks = document.querySelectorAll(".nav-link");

      navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          navLinks.forEach((l) => l.classList.remove("active"));
          e.target.classList.add("active");
        });
      });

      // Sync visitor count in footer
  document.getElementById("footerVisitorCount").innerText =localStorage.getItem("visitorCounter") || 1;
      // Visitor count using localStorage
     function updateVisitorCount() {
  let count = localStorage.getItem("visitorCount");
  if (!count) {
    count = 1;
  } else {
    count = parseInt(count) + 1;
  }
  localStorage.setItem("visitorCount", count);

  // Update both counters
  document.getElementById("visitorCount").textContent = `Visitors: ${count}`;
  document.getElementById("footerVisitorCount").textContent = count;
}
updateVisitorCount();

      // Animate sections on scroll
      const fadeElements = document.querySelectorAll(
        ".fade-in, .slide-in-left, .slide-in-right"
      );
      function checkFade() {
        fadeElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 100) {
            el.classList.add("show");
          }
        });
      }
      window.addEventListener("scroll", checkFade);
      window.addEventListener("load", checkFade);

       // Career graph using Chart.js
  document.addEventListener("DOMContentLoaded", () => {
    const ctx = document.getElementById("careerGraph").getContext("2d");

    const milestones = {
      "1950": "Began early research career in Pakistan",
      "1957": "Completed PhD at Cambridge (Theoretical Physics)",
      "1960s": "Worked on Electroweak Unification Theory",
      "1979": "Awarded Nobel Prize in Physics",
      "1996": "Passing and legacy in theoretical physics",
    };

    new Chart(ctx, {
      type: "line",
      data: {
        labels: Object.keys(milestones),
        datasets: [
          {
            label: "Career Highlights",
            data: [1, 3, 7, 10, 12], // progression values
            fill: false,
            borderColor: "#06b6d4",
            backgroundColor: "#06b6d4",
            tension: 0.3,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: "#0f1724",
            pointBorderColor: "#06b6d4",
            borderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            max: 12,
            ticks: {
              color: "#06b6d4",
              stepSize: 2,
            },
            grid: {
              color: "#09414d",
            },
          },
          x: {
            ticks: {
              color: "#06b6d4",
              font: { weight: "bold" },
            },
            grid: {
              color: "#09414d",
            },
          },
        },
        plugins: {
          legend: {
            labels: {
              color: "#06b6d4",
              font: { weight: "bold" },
            },
          },
          tooltip: {
            backgroundColor: "#06b6d4",
            titleColor: "#0f1724",
            bodyColor: "#0f1724",
            callbacks: {
              label: function (context) {
                const year = context.label;
                return milestones[year] || "";
              },
            },
          },
        },
      },
    });
  });

document.addEventListener("DOMContentLoaded", () => {
  const tickerContent = document.getElementById("tickerContent");

  if (!tickerContent) {
    console.warn("⚠️ No tickerContent found on this page");
    return;
  } else {
    console.log("✅ Ticker found, starting update...");
  }

  function updateTicker(locationStr) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString();
    const dateStr = now.toLocaleDateString();
    tickerContent.textContent = `Date: ${dateStr} | Time: ${timeStr} | Location: ${locationStr}`;
  }

  // Check localStorage pehle
  let savedLocation = localStorage.getItem("userLocation");

  if (savedLocation) {
    // Agar pehle se saved hai → wahi use karo
    updateTicker(savedLocation);
    setInterval(() => updateTicker(savedLocation), 1000);
  } else {
    // Pehli baar hi permission puchho
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(2);
          const lon = position.coords.longitude.toFixed(2);
          savedLocation = `Lat: ${lat}, Lon: ${lon}`;
          localStorage.setItem("userLocation", savedLocation); // save kar diya
          updateTicker(savedLocation);
          setInterval(() => updateTicker(savedLocation), 1000);
        },
        () => {
          // Agar deny kar diya ya error aaya to timezone save kar lo
          savedLocation = Intl.DateTimeFormat().resolvedOptions().timeZone;
          localStorage.setItem("userLocation", savedLocation);
          updateTicker(savedLocation);
          setInterval(() => updateTicker(savedLocation), 1000);
        }
      );
    } else {
      // Agar geolocation support hi nahi karta
      savedLocation = Intl.DateTimeFormat().resolvedOptions().timeZone;
      localStorage.setItem("userLocation", savedLocation);
      updateTicker(savedLocation);
      setInterval(() => updateTicker(savedLocation), 1000);
    }
  }
});

