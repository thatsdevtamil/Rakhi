/* ==========================================================================
   RAKSHA BANDHAN SURPRISE - VANILLA JAVASCRIPT CONTROLLER
   Pure ES6+ | Zero Dependencies | Lightweight & Production Ready
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. EASY PERSONALIZATION CONFIGURATION OBJECT
// --------------------------------------------------------------------------
const config = {
  sisterName: "Golden Sister",
  brotherName: "Your Diamond Brother",
  secretPassword: "Golden Sister",
  introText: `Life wouldn’t be the same without you. You may be my step sister by relation, but to me, you’re simply my sister one of the most special people in my life. I’m truly lucky to have a Golden Sister like you. No matter where life takes us, you’ll always be my Golden Sister, and I’ll always be your Diamond Brother. ❤️Life wouldn't be the same without you.
You're not just my sister, you're one of the most special people in my life.`,
  letterHeading: "Dear Golden Sister, 💛",
  letterBody: ` I may not say it often, but I’m truly lucky to have you in my life. 🫂
  From silly fights 😂 to endless laughs and beautiful memories, every moment with you is special.
  You’re not just my sister you’re my Golden Sister, and I’ll always be your Diamond Brother. 💎💛
  
  No matter where life takes us, our bond will always remain special. ♾️
  
  Happy Raksha Bandhan, Golden Sister! 🪢💛`,
  giftMessage:
    "Your real gift is knowing that no matter where life takes us, I’ll always be one of your All brothers, and your Diamond Brother 💎, and I’ll always have your back. ❤️♾️",
  finalMessage: "Forever My Sister. Forever My Family. ❤️",
};

// Memory gallery images metadata
const galleryItems = [
  {
    title: "That crazy day 😂",
    src: "assets/images/memory1.jpg",
    color: "#F9E4EC",
  },
  {
    title: "Best memories ❤️",
    src: "assets/images/memory2.jpg",
    color: "#FDF0F5",
  },
  {
    title: "Always smiling ✨",
    src: "assets/images/memory3.jpg",
    color: "#EAE6FF",
  },
  {
    title: "Our unforgettable moment 🌸",
    src: "assets/images/memory4.jpg",
    color: "#FAF4EF",
  },
  {
    title: "Sibling chaos 😎",
    src: "assets/images/memory5.jpg",
    color: "#FFFDF9",
  },
  {
    title: "Forever memories 💖",
    src: "assets/images/memory6.jpg",
    color: "#FDF0A6",
  },
];

// --------------------------------------------------------------------------
// 2. DOM CONTENT LOADED INITIALIZATION
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initPersonalization();
  initImageFallbacks();
  initAmbientCanvas();
  initConfettiCanvas();
  initAudioController();
  initHeroSequence();
  initLightboxGallery();
  initScrollReveal();
  initRakhiCeremony();
  initSecretUnlock();
  initGiftReveal();
});

// --------------------------------------------------------------------------
// 3. PERSONALIZATION POPULATOR
// --------------------------------------------------------------------------
function initPersonalization() {
  // Populate Sister Name across all elements
  document.querySelectorAll(".sister-name-text").forEach((el) => {
    el.textContent = config.sisterName;
  });

  // Populate Brother Name across all elements
  document.querySelectorAll(".brother-name-text").forEach((el) => {
    el.textContent = config.brotherName;
  });

  // Intro section text
  const introTextEl = document.getElementById("intro-editable-text");
  if (introTextEl && config.introText) {
    introTextEl.textContent = config.introText;
  }

  // Personal Letter Box
  const letterBox = document.getElementById("letter-content-box");
  if (letterBox && config.letterBody) {
    const fullLetter = `${config.letterHeading}\n\n${config.letterBody}`;
    letterBox.textContent = fullLetter;

    // Handle read-more toggle if letter is very long (> 300 chars)
    if (fullLetter.length > 350) {
      const readMoreBtn = document.getElementById("read-more-btn");
      if (readMoreBtn) {
        readMoreBtn.classList.remove("hidden");
        letterBox.style.maxHeight = "220px";
        letterBox.style.overflow = "hidden";
        letterBox.style.transition = "max-height 0.5s ease";

        readMoreBtn.addEventListener("click", () => {
          if (letterBox.style.maxHeight === "220px") {
            letterBox.style.maxHeight = "2000px";
            readMoreBtn.innerHTML = 'Read Less <span class="arrow">↑</span>';
          } else {
            letterBox.style.maxHeight = "220px";
            readMoreBtn.innerHTML = 'Read More <span class="arrow">↓</span>';
          }
        });
      }
    }
  }

  // Gift Message
  const giftMsgEl = document.getElementById("gift-message-text");
  if (giftMsgEl && config.giftMessage) {
    giftMsgEl.textContent = config.giftMessage;
  }

  // Final Heading
  const finalHeadingEl = document.getElementById("final-heading-text");
  if (finalHeadingEl && config.finalMessage) {
    finalHeadingEl.textContent = config.finalMessage;
  }
}

// --------------------------------------------------------------------------
// 4. IMAGE & AUDIO FALLBACK GENERATOR (PREVENTS BROKEN GRAPHICS)
// --------------------------------------------------------------------------
function initImageFallbacks() {
  // Generate inline SVG Data URLs so missing files look beautiful!
  const createSvgPlaceholder = (title, icon, bgColor) => {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
            <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="${bgColor || "#F9E4EC"}"/>
                    <stop offset="100%" stop-color="#FAF4EF"/>
                </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grad)"/>
            <circle cx="300" cy="200" r="80" fill="#D4AF37" opacity="0.2"/>
            <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-size="50">${icon}</text>
            <text x="50%" y="65%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#6A1B29">${title}</text>
            <text x="50%" y="78%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#7D6B70">Raksha Bandhan Memory ❤️</text>
        </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };

  // Main Sister photo fallback
  const sisterImg = document.getElementById("sister-img");
  if (sisterImg) {
    sisterImg.onerror = () => {
      sisterImg.src = createSvgPlaceholder(
        `For ${config.sisterName} 💕`,
        "🌸",
        "#FDF0F5",
      );
    };
  }

  // Gallery images fallbacks
  const galleryImgs = document.querySelectorAll(".gallery-img");
  galleryImgs.forEach((img, idx) => {
    img.onerror = () => {
      const item = galleryItems[idx] || { title: "Memory", color: "#F9E4EC" };
      img.src = createSvgPlaceholder(item.title, "📸", item.color);
    };
  });
}

// --------------------------------------------------------------------------
// 5. AMBIENT FLOATING PARTICLES CANVAS
// --------------------------------------------------------------------------
let ambientCanvas,
  ambientCtx,
  particles = [];

function initAmbientCanvas() {
  ambientCanvas = document.getElementById("ambient-canvas");
  if (!ambientCanvas) return;
  ambientCtx = ambientCanvas.getContext("2d");

  resizeCanvas(ambientCanvas);
  window.addEventListener("resize", () => resizeCanvas(ambientCanvas));

  // Create 30 gentle floating stars/hearts
  for (let i = 0; i < 30; i++) {
    particles.push({
      x: Math.random() * ambientCanvas.width,
      y: Math.random() * ambientCanvas.height,
      size: Math.random() * 4 + 2,
      speedY: Math.random() * 0.5 + 0.2,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.3,
      symbol: Math.random() > 0.6 ? "✨" : "💖",
    });
  }

  animateAmbient();
}

function animateAmbient() {
  ambientCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);

  particles.forEach((p) => {
    p.y -= p.speedY;
    p.x += p.speedX;

    if (p.y < -20) {
      p.y = ambientCanvas.height + 20;
      p.x = Math.random() * ambientCanvas.width;
    }

    ambientCtx.globalAlpha = p.opacity;
    ambientCtx.font = `${p.size * 3}px sans-serif`;
    ambientCtx.fillText(p.symbol, p.x, p.y);
  });

  requestAnimationFrame(animateAmbient);
}

function resizeCanvas(canvas) {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// --------------------------------------------------------------------------
// 6. VANILLA JS CONFETTI SYSTEM
// --------------------------------------------------------------------------
let confettiCanvas,
  confettiCtx,
  confettiPieces = [];

function initConfettiCanvas() {
  confettiCanvas = document.getElementById("confetti-canvas");
  if (!confettiCanvas) return;
  confettiCtx = confettiCanvas.getContext("2d");
  resizeCanvas(confettiCanvas);
  window.addEventListener("resize", () => resizeCanvas(confettiCanvas));
}

function launchConfetti(count = 100) {
  if (!confettiCtx) return;
  const colors = ["#D4AF37", "#E8829C", "#C25975", "#FDF0A6", "#EAE6FF"];

  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 300,
      y: confettiCanvas.height / 2 + (Math.random() - 0.5) * 100,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 1) * 14 - 3,
      gravity: 0.25,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
    });
  }

  if (confettiPieces.length === count) {
    animateConfetti();
  }
}

function animateConfetti() {
  if (confettiPieces.length === 0) {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    return;
  }

  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach((p, idx) => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotationSpeed;
    p.opacity -= 0.008;

    if (p.opacity <= 0 || p.y > confettiCanvas.height) {
      confettiPieces.splice(idx, 1);
    } else {
      confettiCtx.save();
      confettiCtx.globalAlpha = p.opacity;
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      confettiCtx.restore();
    }
  });

  requestAnimationFrame(animateConfetti);
}

// --------------------------------------------------------------------------
// 7. AUDIO CONTROLLER
// --------------------------------------------------------------------------
function initAudioController() {
  const musicBtn = document.getElementById("music-toggle");
  const bgMusic = document.getElementById("bg-music");
  const musicIcon = document.getElementById("music-icon");

  if (!musicBtn || !bgMusic) return;

  let isPlaying = sessionStorage.getItem("rakhi_music_state") === "playing";

  // Handle missing audio file gracefully
  bgMusic.addEventListener("error", () => {
    musicBtn.title = "Audio file not found";
  });

  const toggleMusic = () => {
    if (bgMusic.paused) {
      bgMusic
        .play()
        .then(() => {
          isPlaying = true;
          musicBtn.classList.add("playing");
          musicIcon.textContent = "🔊";
          sessionStorage.setItem("rakhi_music_state", "playing");
        })
        .catch((err) => {
          console.log("Audio playback deferred for user interaction", err);
        });
    } else {
      bgMusic.pause();
      isPlaying = false;
      musicBtn.classList.remove("playing");
      musicIcon.textContent = "🎵";
      sessionStorage.setItem("rakhi_music_state", "paused");
    }
  };

  musicBtn.addEventListener("click", toggleMusic);

  // Auto-resume if user previously enabled music in session
  if (isPlaying) {
    document.addEventListener(
      "click",
      function startOnFirstGesture() {
        if (sessionStorage.getItem("rakhi_music_state") === "playing") {
          bgMusic
            .play()
            .then(() => {
              musicBtn.classList.add("playing");
              musicIcon.textContent = "🔊";
            })
            .catch(() => {});
        }
        document.removeEventListener("click", startOnFirstGesture);
      },
      { once: true },
    );
  }
}

// --------------------------------------------------------------------------
// 8. HERO SEQUENCE & UNLOCK MAIN CONTENT
// --------------------------------------------------------------------------
function initHeroSequence() {
  const openBtn = document.getElementById("open-surprise-btn");
  const mainContent = document.getElementById("main-content");
  const scrollIndicator = document.getElementById("scroll-indicator");

  if (!openBtn || !mainContent) return;

  openBtn.addEventListener("click", () => {
    // Smoothly display main content
    mainContent.classList.remove("hidden-content");
    mainContent.classList.add("visible-content");

    // Launch celebratory confetti burst
    launchConfetti(120);

    // Smooth scroll to Introduction section
    const introSection = document.getElementById("introduction");
    if (introSection) {
      introSection.scrollIntoView({ behavior: "smooth" });
    }

    if (scrollIndicator) {
      scrollIndicator.style.display = "none";
    }
  });
}

// --------------------------------------------------------------------------
// 9. LIGHTBOX GALLERY CONTROLLER
// --------------------------------------------------------------------------
let currentGalleryIdx = 0;

function initLightboxGallery() {
  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  if (!lightboxModal || !galleryCards.length) return;

  const openLightbox = (index) => {
    currentGalleryIdx = index;
    const card = galleryCards[index];
    const img = card.querySelector(".gallery-img");
    const caption = card.querySelector(".gallery-caption").textContent;

    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption;
    lightboxCounter.textContent = `${index + 1} / ${galleryCards.length}`;

    lightboxModal.classList.remove("hidden");
    lightboxModal.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    lightboxModal.classList.add("hidden");
    lightboxModal.setAttribute("aria-hidden", "true");
  };

  const navNext = () => {
    currentGalleryIdx = (currentGalleryIdx + 1) % galleryCards.length;
    openLightbox(currentGalleryIdx);
  };

  const navPrev = () => {
    currentGalleryIdx =
      (currentGalleryIdx - 1 + galleryCards.length) % galleryCards.length;
    openLightbox(currentGalleryIdx);
  };

  galleryCards.forEach((card, idx) => {
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener("click", navNext);
  if (lightboxPrev) lightboxPrev.addEventListener("click", navPrev);

  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightboxModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") navNext();
    if (e.key === "ArrowLeft") navPrev();
  });
}

// --------------------------------------------------------------------------
// 10. SCROLL REVEAL (INTERSECTION OBSERVER)
// --------------------------------------------------------------------------
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if (!revealElements.length || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((el) => observer.observe(el));
}

// --------------------------------------------------------------------------
// 11. INTERACTIVE RAKHI CEREMONY
// --------------------------------------------------------------------------
function initRakhiCeremony() {
  const tieBtn = document.getElementById("tie-rakhi-btn");
  const rakhiMsg = document.getElementById("rakhi-message");
  const mandala = document.getElementById("ceremony-mandala");

  if (!tieBtn || !rakhiMsg) return;

  let tied = false;

  tieBtn.addEventListener("click", () => {
    if (tied) return;

    tied = true;
    mandala.classList.add("tied");

    // Update Message
    rakhiMsg.style.transform = "scale(1.05)";
    rakhiMsg.style.color = "#C25975";
    rakhiMsg.textContent = "Promise accepted! ❤️ A bond that lasts forever.";

    // Update Button
    tieBtn.innerHTML = '<span class="btn-text">Rakhi Tied! ❤️</span>';
    tieBtn.disabled = true;
    tieBtn.style.opacity = "0.85";

    // Burst Confetti & Sparkles
    launchConfetti(90);
  });
}

// --------------------------------------------------------------------------
// 12. SECRET SURPRISE UNLOCK MODAL
// --------------------------------------------------------------------------
function initSecretUnlock() {
  const unlockBtn = document.getElementById("unlock-surprise-btn");
  const modal = document.getElementById("password-modal");
  const modalClose = document.getElementById("modal-close-btn");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");
  const giftSection = document.getElementById("gift");
  const secretLockIcon = document.getElementById("secret-lock-icon");

  if (!unlockBtn || !modal) return;

  const openModal = () => {
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    passwordInput.value = "";
    passwordError.classList.add("hidden");
    passwordInput.focus();
  };

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  };

  unlockBtn.addEventListener("click", openModal);
  if (modalClose) modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  if (passwordForm) {
    passwordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = passwordInput.value.trim().toLowerCase();
      const expected = config.secretPassword.trim().toLowerCase();

      if (entered === expected) {
        // Correct Password!
        closeModal();
        secretLockIcon.textContent = "🔓";

        // Unlock Gift Section
        if (giftSection) {
          giftSection.classList.remove("hidden", "locked-gift");
          giftSection.scrollIntoView({ behavior: "smooth" });
        }

        launchConfetti(150);
      } else {
        // Incorrect Password
        passwordError.classList.remove("hidden");
        const modalContent = modal.querySelector(".modal-content");
        if (modalContent) {
          modalContent.classList.add("shake");
          setTimeout(() => modalContent.classList.remove("shake"), 400);
        }
      }
    });
  }
}

// --------------------------------------------------------------------------
// 13. 3D GIFT BOX REVEAL
// --------------------------------------------------------------------------
function initGiftReveal() {
  const openGiftBtn = document.getElementById("open-gift-btn");
  const giftBox = document.getElementById("3d-gift-box");
  const giftStatus = document.getElementById("gift-status-text");
  const revealedCard = document.getElementById("revealed-gift-card");

  if (!openGiftBtn || !giftBox) return;

  let giftOpened = false;

  const openGift = () => {
    if (giftOpened) return;
    giftOpened = true;

    // Animate Gift Box Lid
    giftBox.classList.add("opened");

    if (giftStatus) {
      giftStatus.textContent = "Surprise! ✨";
      giftStatus.style.color = "#C25975";
    }

    // Show Revealed Message Card
    setTimeout(() => {
      if (revealedCard) {
        revealedCard.classList.remove("hidden");
        revealedCard.scrollIntoView({ behavior: "smooth" });
      }
      launchConfetti(180);
    }, 500);

    openGiftBtn.style.display = "none";
  };

  openGiftBtn.addEventListener("click", openGift);
  giftBox.addEventListener("click", openGift);
}
