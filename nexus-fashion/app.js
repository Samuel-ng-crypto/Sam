
const bagCount = document.getElementById("bagCount");
const toast = document.getElementById("toast");
const bagButton = document.getElementById("bagButton");

let bag = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Add products to bag
document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    bag++;
    bagCount.textContent = bag;
    showToast(button.dataset.name + " added to your bag!");
  });
});

bagButton.addEventListener("click", () => {
  showToast("Your bag contains " + bag + " item(s).");
});

// Mobile navigation
const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Product category filters
const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;

    products.forEach(product => {
      const matches =
        category === "all" ||
        product.dataset.category === category;

      product.classList.toggle("hidden", !matches);
    });
  });
});

// Change the website's accent colour
const colorThemes = {
  cyan: {
    accent: "#00e5ff",
    glow: "rgba(0,229,255,.24)"
  },
  pink: {
    accent: "#ff42ae",
    glow: "rgba(255,66,174,.25)"
  },
  green: {
    accent: "#65ff9b",
    glow: "rgba(101,255,155,.23)"
  },
  orange: {
    accent: "#ff9d42",
    glow: "rgba(255,157,66,.24)"
  }
};

document.querySelectorAll(".color-dot").forEach(button => {
  button.addEventListener("click", () => {
    const selected = colorThemes[button.dataset.color];

    document.documentElement.style.setProperty(
      "--accent",
      selected.accent
    );

    document.documentElement.style.setProperty(
      "--glow",
      selected.glow
    );

    document.querySelectorAll(".color-dot").forEach(dot => {
      dot.classList.remove("active");
    });

    button.classList.add("active");

    showToast("Your NEXUS theme has changed!");
  });
});

// 3D card tilt for devices with a mouse
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canHover) {
  document.querySelectorAll("[data-tilt]").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 12;
      const rotateX = (0.5 - y) * 12;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// Interactive hero object
const heroObject = document.getElementById("heroObject");

if (canHover) {
  const heroVisual = document.querySelector(".hero-visual");

  heroVisual.addEventListener("mousemove", event => {
    const rect = heroVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroObject.style.animation = "none";
    heroObject.style.transform =
      `rotate(-23deg) rotateY(${x * 35 - 20}deg) translateY(${y * -20}px)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    heroObject.style.transform = "";
    heroObject.style.animation = "";
  });
}

console.log("NEXUS FASHION initialized successfully.");
