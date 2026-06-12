const TOKEN_CA = "partypump";

const PUMPSWAP_URL = `https://swap.pump.fun/?output=${TOKEN_CA}`;
const DEXSCREENER_URL = `https://dexscreener.com/solana/${TOKEN_CA}`;
const DEXSCREENER_EMBED = `https://dexscreener.com/solana/${TOKEN_CA}?embed=1&theme=dark&trades=0&info=0`;

const buyLinks = [
  "heroBuyBtn",
  "howBuyBtn",
  "joinBuyBtn",
  "navBuyBtn",
  "footerBuyBtn",
];

const chartLinks = ["chartLinkBtn", "footerChartBtn"];

buyLinks.forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = PUMPSWAP_URL;
});

chartLinks.forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = DEXSCREENER_URL;
});

const dexEmbed = document.getElementById("dexscreenerEmbed");
if (dexEmbed) dexEmbed.src = DEXSCREENER_EMBED;

const copyBtn = document.getElementById("copyCa");
const caText = document.getElementById("caText");

if (copyBtn && caText) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(TOKEN_CA);
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("copied");
      }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNode(caText);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      document.execCommand("copy");
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    }
  });
}

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-item img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});
