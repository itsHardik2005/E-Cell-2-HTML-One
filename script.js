// 1. Register Plugin ONLY ONCE at the top
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  // ===========================================
  // 1. NAV ANIMATION
  // ===========================================
  gsap.set("nav", {
    width: "100%",
    borderRadius: "0px",
  });

  const navTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#section1",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });

  navTimeline
    .to(
      "nav",
      {
        width: "50%",
        borderRadius: "700px",
        duration: 1,
        position: "fixed",
        height: "60px",
        // margin: "5px",
        // top: "20px",
        boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 8px",
      },
      0
    )
    .to(
      "nav img",
      {
        width: "32px",
        height: "32px",
        duration: 1,
      },
      0
    )
    .to(
      ".first li",
      {
        margin: "0.5vw",
        duration: 1,
      },
      0
    );

  // ===========================================
  // 2. TEXT SPLIT ANIMATION
  // ===========================================
  function splitScrollAnimation(selector, strength = 40) {
  const el = document.querySelector(selector);
  if (!el) return;

  const split = new SplitType(el, {
    types: "words",
    tagName: "span",
  });

  const words = split.words;
  const centerIndex = (words.length - 1) / 2;

  // Entry animation
  gsap.from(words, {
    yPercent: 100,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.08,
  });

  // Scroll animation (SAFE)
  gsap.to(words, {
    xPercent: (index) => {
      const offset = (index - centerIndex) * strength;
      return gsap.utils.clamp(-120, 120, offset);
    },
    ease: "none",
    scrollTrigger: {
      trigger: "#section1",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
}
splitScrollAnimation("#main", 40);
splitScrollAnimation("#main2", 55);


  // ===========================================
  // 3. BOTTOM CARDS REVEAL & WAVE
  // ===========================================
  const cards = document.querySelectorAll("#feature-cards .card");

  if (cards.length > 0) {
    // Part A: The Reveal (Enter from bottom)
    gsap.fromTo(
      cards,
      { opacity: 0, y: 120 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1, // Reduced stagger for snappier feel
        ease: "power1.out",
        scrollTrigger: {
          trigger: "#feature-cards",
          start: "top 80%", // Triggers slightly earlier
          end: "top 60%",
          scrub: true,
        },
      }
    );

    // Part B: The High-Frequency Wave
    // We use a single ScrollTrigger that updates all cards on every frame
    ScrollTrigger.create({
      trigger: "#feature-cards",
      start: "top bottom",
      end: "bottom top",
      scrub: true, // Links the wave strictly to scrollbar movement
      onUpdate: (self) => {
        // self.progress is a value between 0 and 1
        cards.forEach((card, i) => {
          // Math Logic:
          // (self.progress * 15) -> Speed of the wave
          // (i * 0.5) -> Phase shift (delay) between cards
          // * 30 -> Amplitude (how high/low they go in %)

          const wavePosition = Math.sin(self.progress * 20 + i * 0.5);

          gsap.set(card, {
            // We use yPercent so it doesn't conflict with the 'y' (pixels) used in the reveal
            yPercent: wavePosition * 25,
            // rotate: wavePosition * 5 // Subtle rotation with the wave
          });
        });
      },
    });
  }
});

let typeSplit = new SplitType("#HIT", {
  types: "lines, words, chars",
  tagName: "span",
});

gsap.from("#HIT .line", {
  y: "100%",
  opacity: 1,
  duration: 3.15,
  ease: "elastic.out",
  stagger: 0.2,

  scrollTrigger: {
    trigger: "#HIT",
    start: "bottom bottom",
  },
});

let typeSplit1 = new SplitType("#HIT2", {
  types: "lines, words, chars",
  tagName: "span",
});

gsap.from("#HIT2 .word", {
  y: "100%",
  opacity: 1,
  duration: 3.15,
  ease: "elastic.out",
  stagger: 0.2,

  scrollTrigger: {
    trigger: "#HIT2",
    start: "bottom bottom",
  },
});

const split = new SplitType("#only", {
  types: "chars",
});

gsap.to(split.chars, {
  x: -10,
  duration: 0.7,
  ease: "power2.inOut",
  yoyo: true,
  stagger: 0.08,
  repeat: -1,
});

document.querySelectorAll(".ach-text").forEach((el) => {
  const distance = 150;
  const direction = "horizontal";
  const reverse = false;
  const duration = 1.2;
  const ease = "bounce.out";
  const initialOpacity = 0.0;
  const scale = 1.1;
  const threshold = 0.2;
  const delay = 0.3;

  const axis = direction === "horizontal" ? "x" : "y";
  const offset = reverse ? -distance : distance;

  gsap.set(el, {
    [axis]: offset,
    scale,
    opacity: initialOpacity,
    visibility: "visible",
  });

  gsap.to(el, {
    [axis]: 0,
    scale: 1,
    opacity: 1,
    duration,
    delay,
    ease,
    scrollTrigger: {
      trigger: el,
      start: `top ${(1 - threshold) * 100}%`,
      once: true,
    },
  });
});

/* Scroll-in animation */
gsap.from(".achievement-card", {
  opacity: 0,
  y: 60,
  scale: 1,
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".card-wrapper",
    start: "top 75%",
  },
});

/* Hover animation */
document.querySelectorAll(".achievement-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      // y: -14,
      scale: 1.03,
      duration: 0.35,
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.35,
      ease: "power2.out",
    });
  });
});

/* Stagger reveal animation */
gsap.from(".numbers-card", {
  opacity: 0,
  y: 50,
  scale: 0.95,
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".numbers-grid",
    start: "top 75%",
  },
});

/* Count-up animation */
document.querySelectorAll(".count").forEach((counter) => {
  gsap.fromTo(
    counter,
    { innerText: 0 },
    {
      innerText: counter.dataset.value,
      duration: 1.8,
      ease: "power1.out",
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: counter,
        start: "top 80%",
        once: true,
      },
    }
  );
});

document.querySelectorAll(".mentors-card").forEach((el) => {
  const distance = 150;
  const axis = "x"; // horizontal
  const offset = distance;

  gsap.set(el, {
    x: offset,
    scale: 1,
    opacity: 0.0,
    visibility: "visible",
  });

  gsap.to(el, {
    x: 0,
    scale: 1,
    opacity: 1,
    duration: 0.5,
    delay: 0.1,
    ease: "power1.out",
    scrollTrigger: {
      trigger: el,
      start: "top 80%", // threshold = 0.2
      once: true,
    },
  });
});
document.querySelectorAll(".funds-card").forEach((el) => {
  const distance = 150;
  const axis = "x"; // horizontal
  const offset = -distance;

  gsap.set(el, {
    x: offset,
    scale: 1,
    opacity: 0.0,
    visibility: "visible",
  });

  gsap.to(el, {
    x: 0,
    scale: 1,
    opacity: 1,
    duration: 0.5,
    delay: 0.1,
    ease: "power1.out",
    scrollTrigger: {
      trigger: el,
      start: "top 80%", // threshold = 0.2
      once: true,
    },
  });
});

document.querySelectorAll(".tilted-card-figure").forEach((card) => {
  const inner = card.querySelector(".tilted-card-inner");
  const rotateAmplitude = 14;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / rect.height) * rotateAmplitude;
    const rotateY = (x / rect.width) * rotateAmplitude;

    inner.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `;
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});

document.querySelectorAll(".team-card").forEach((card) => {
  const inner = card.querySelector(".team-card-inner");
  const strength = 14;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / rect.height) * strength;
    const rotateY = (x / rect.width) * strength;

    inner.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.04)
    `;
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});

gsap.registerPlugin(ScrollTrigger);

gsap.to(".site-footer", {
  borderTopLeftRadius: "0px",
  borderTopRightRadius: "0px",
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".site-footer",
    start: "top bottom",
    end: "top center",
    scrub: true,
  },
});
