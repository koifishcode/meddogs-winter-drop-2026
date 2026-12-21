// Artwork filenames are centralized here. Add the supplied original files at these paths.
const artwork = {
  emblem: "assets/images/wardogs-emblem.png",
  hero: "assets/images/background.png",
  banner: "assets/images/meddogs-2026-banner.png",
  card: {
    title: "CHRISTMAS GREETING",
    category: "CRATE 01 — CHRISTMAS GREETING",
    description: "A commemorative Christmas greeting from the WarDogs CM Combat Medics.",
    image: "assets/images/christmas-card.png",
    filename: "WarDogsCM_Christmas_2026.png",
    resolution: "FULL RESOLUTION"
  },
  signature: {
    title: "FORUM SIGNATURE",
    category: "CRATE 02 — UNIT IDENTIFICATION",
    description: "Show your colours. Carry the WarDogs CM identity into the new year.",
    image: "assets/images/forum-signature.png",
    filename: "MedDogs_2026_Forum_Signature.png",
    resolution: "FULL RESOLUTION"
  },
  wallpaper: {
    title: "PHONE WALLPAPER",
    category: "CRATE 03 — PERSONAL EQUIPMENT",
    description: "Take the pack with you, wherever the mission takes you.",
    image: "assets/images/phone-wallpaper-emblem.png",
    filename: "WarDogsCM_Phone_Wallpaper_Emblem_2026.png",
    resolution: "FULL RESOLUTION",
    variants: [
      {
        label: "EMBLEM",
        image: "assets/images/phone-wallpaper-emblem.png",
        filename: "WarDogsCM_Phone_Wallpaper_Emblem_2026.png"
      },
      {
        label: "WINTER CAMP",
        image: "assets/images/phone-wallpaper-winter-camp.png",
        filename: "WarDogsCM_Phone_Wallpaper_Winter_Camp_2026.png"
      }
    ]
  },
  desktopWallpaper: {
    title: "DESKTOP WALLPAPER",
    category: "CRATE 04 — DESKTOP EQUIPMENT",
    description: "Bring the WarDogs CM winter drop to your desktop.",
    image: "assets/images/desktop-wallpaper.png",
    filename: "WarDogsCM_Desktop_Wallpaper_2026.png",
    resolution: "FULL RESOLUTION"
  }
};

document.querySelectorAll("[data-artwork]").forEach((container) => {
  const key = container.dataset.artwork;
  const image = container.querySelector("img");
  const source = artwork[key]?.image || artwork[key];
  if (!image || !source) return;
  image.addEventListener("error", () => {
    container.dataset.missing = source.split("/").pop();
  }, { once: true });
  image.addEventListener("load", () => {
    delete container.dataset.missing;
  }, { once: true });
  image.src = source;
});

const dialog = document.querySelector(".asset-dialog");
const dialogImage = dialog.querySelector(".dialog-image");
const dialogImageWrap = dialog.querySelector(".dialog-image-wrap");
const dialogDownload = dialog.querySelector(".dialog-download");
const missingNote = dialog.querySelector(".missing-note");
const dialogVariants = dialog.querySelector(".dialog-variants");
function setAssetAvailability(available) {
  dialogImageWrap.toggleAttribute("data-missing", !available);
  dialogDownload.setAttribute("aria-disabled", String(!available));
  if (available) {
    missingNote.hidden = true;
  } else {
    missingNote.hidden = false;
  }
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const activeAsset = artwork[button.dataset.open];
    if (!activeAsset) return;

    dialogVariants.replaceChildren();
    dialogVariants.hidden = true;
    dialog.querySelector("#dialog-title").textContent = activeAsset.title;
    dialog.querySelector(".dialog-index").textContent = activeAsset.category;
    dialog.querySelector(".dialog-description").textContent = activeAsset.description;
    dialog.querySelector(".resolution-value").textContent = activeAsset.resolution;
    dialogImage.alt = `${activeAsset.title} artwork preview`;
    dialogImageWrap.removeAttribute("data-missing");
    setAssetAvailability(false);

    if (activeAsset.variants?.length) {
      dialogVariants.hidden = false;
      activeAsset.variants.forEach((variant, index) => {
        const variantButton = document.createElement("button");
        variantButton.type = "button";
        variantButton.className = "dialog-variant";
        variantButton.setAttribute("aria-pressed", String(index === 0));

        const preview = document.createElement("img");
        preview.src = variant.image;
        preview.alt = "";
        preview.addEventListener("error", () => {
          variantButton.dataset.missing = "true";
        }, { once: true });

        const label = document.createElement("span");
        label.textContent = variant.label;
        variantButton.append(preview, label);
        variantButton.addEventListener("click", () => {
          dialogVariants.querySelectorAll(".dialog-variant").forEach((item) => item.setAttribute("aria-pressed", "false"));
          variantButton.setAttribute("aria-pressed", "true");
          dialogDownload.href = variant.image;
          dialogDownload.download = variant.filename;
          dialogImage.alt = `${activeAsset.title} — ${variant.label}`;
          dialogImageWrap.removeAttribute("data-missing");
          setAssetAvailability(false);
          dialogImage.src = variant.image;
        });
        dialogVariants.append(variantButton);
      });

      const firstVariant = activeAsset.variants[0];
      dialogDownload.href = firstVariant.image;
      dialogDownload.download = firstVariant.filename;
      dialogImage.src = firstVariant.image;
    } else {
      dialogDownload.href = activeAsset.image;
      dialogDownload.download = activeAsset.filename;
      dialogImage.src = activeAsset.image;
    }
    dialog.showModal();
  });
});

dialogImage.addEventListener("error", () => setAssetAvailability(false));
dialogImage.addEventListener("load", () => setAssetAvailability(true));
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  dialogImage.removeAttribute("src");
});
dialogDownload.addEventListener("click", (event) => {
  if (dialogDownload.getAttribute("aria-disabled") === "true") event.preventDefault();
});

const sections = [...document.querySelectorAll("#arrival, #supply-drop, #command")];
const navLinks = [...document.querySelectorAll("[data-section-link]")];
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

const canvas = document.querySelector(".weather");
const context = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (context && !reducedMotion) {
  const flakes = [];
  let width = 0;
  let height = 0;
  let frame = 0;

  function resizeWeather() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = width < 600 ? 26 : 48;
    flakes.length = 0;
    for (let i = 0; i < count; i += 1) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + .45,
        speed: Math.random() * .42 + .19,
        drift: Math.random() * .35 - .18,
        alpha: Math.random() * .4 + .2
      });
    }
  }

  function drawWeather() {
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(226, 232, 235, ${flake.alpha})`;
      context.fill();
      flake.y += flake.speed;
      flake.x += flake.drift;
      if (flake.y > height + 3) {
        flake.y = -4;
        flake.x = Math.random() * width;
      }
      if (flake.x < -4) flake.x = width + 4;
      if (flake.x > width + 4) flake.x = -4;
    }
    frame = window.requestAnimationFrame(drawWeather);
  }

  resizeWeather();
  drawWeather();
  window.addEventListener("resize", resizeWeather, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(frame);
    } else {
      drawWeather();
    }
  });
}
