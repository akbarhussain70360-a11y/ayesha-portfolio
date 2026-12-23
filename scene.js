// PAGE LOADER

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("loader-hidden");
        }, 800);
    }
});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".about-text, .about-visual,".digital-universe, .universe-scene, ".expertise-heading, .skill-card, .work-heading, .work-card, .contact-content"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});


// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }
});
// HERO 3D MOUSE MOVEMENT

const hero = document.querySelector(".hero");
const heroArt = document.querySelector(".hero-art");

if (hero && heroArt) {
    hero.addEventListener("mousemove", (event) => {
        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroArt.style.transform =
            `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });

    hero.addEventListener("mouseleave", () => {
        heroArt.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
}
// MAGNETIC BUTTON EFFECT

const magneticButtons = document.querySelectorAll(
    ".main-button, .nav-button, .contact-button, .instagram-button"
);

magneticButtons.forEach((button) => {

    button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translate(0, 0)";
    });

});
// DIGITAL UNIVERSE 3D MOUSE EFFECT

const universe = document.querySelector(".universe-scene");

if (universe) {
    universe.addEventListener("mousemove", (event) => {
        const rect = universe.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        universe.style.transform =
            `rotateY(${x * 25}deg) rotateX(${-y * 25}deg)`;
    });

    universe.addEventListener("mouseleave", () => {
        universe.style.transform = "";
   /* ADVANCED HERO 3D PARALLAX */

const heroVisual = document.querySelector(".hero-art");
const heroSphere = document.querySelector(".art-object");
const heroRings = document.querySelectorAll(".art-ring");
const heroCards = document.querySelectorAll(".art-card");

if (heroVisual && heroSphere) {

    heroVisual.addEventListener("mousemove", (e) => {

        const rect = heroVisual.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        heroSphere.style.transform =
            `translateY(-5px) rotateY(${x * 25}deg) rotateX(${-y * 25}deg)`;

        heroRings.forEach((ring, index) => {
            ring.style.translate =
                `${x * (index + 1) * 12}px ${y * (index + 1) * 12}px`;
        });

        heroCards.forEach((card, index) => {
            card.style.translate =
                `${x * (index + 1) * 18}px ${y * (index + 1) * 18}px`;
        });

    });

    heroVisual.addEventListener("mouseleave", () => {

        heroSphere.style.transform = "";

        heroRings.forEach(ring => {
            ring.style.translate = "";
        });

        heroCards.forEach(card => {
            card.style.translate = "";
        });

    });
}
const sphere = document.querySelector(".art-object");

if (sphere) {
    sphere.addEventListener("click", () => {
        sphere.classList.toggle("clicked");
    });
}
/* CINEMATIC 3D MOUSE PARALLAX */

document.addEventListener("mousemove", (e) => {
    const hero = document.querySelector(".hero");
    const sphere = document.querySelector(".art-object");

    if (!hero || !sphere) return;

    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);

    sphere.style.translate = `${x * 25}px ${y * 25}px`;
});
/* 3D INTERACTIVE PHOTO TILT */

document.querySelectorAll(".work-photo").forEach((photo) => {

    photo.addEventListener("mousemove", (e) => {
        const rect = photo.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 18;
        const rotateX = ((y / rect.height) - 0.5) * -18;

        photo.style.animationPlayState = "paused";
        photo.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    });

    photo.addEventListener("mouseleave", () => {
        photo.style.animationPlayState = "running";
        photo.style.transform = "";
    });

});
/* WORK PHOTO SCROLL REVEAL */

const workPhotos = document.querySelectorAll(".work-photo");

const photoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-photo");
        }
    });
}, {
    threshold: 0.2
});

workPhotos.forEach((photo) => {
    photoObserver.observe(photo);
});
/* CLICKABLE WORK PHOTO LIGHTBOX */

const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.querySelector(".lightbox-close");

document.querySelectorAll(".work-photo img").forEach((img) => {
    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {
        if (!photoLightbox || !lightboxImage) return;

        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        photoLightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closePhotoLightbox() {
    if (!photoLightbox) return;

    photoLightbox.classList.remove("active");
    document.body.style.overflow = "";
}

if (lightboxClose) {
    lightboxClose.addEventListener("click", closePhotoLightbox);
}

if (photoLightbox) {
    photoLightbox.addEventListener("click", (event) => {
        if (event.target === photoLightbox) {
            closePhotoLightbox();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closePhotoLightbox();
    }
});
console.log("LIGHTBOX CODE LOADED");
/* 2027 INTERACTIVE 3D UNIVERSE */

const futureStage = document.querySelector(".future-stage");

if (futureStage) {
    futureStage.addEventListener("mousemove", (e) => {
        const rect = futureStage.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        futureStage.style.transform =
            `rotateY(${x * 25}deg) rotateX(${-y * 25}deg)`;
    });

    futureStage.addEventListener("mouseleave", () => {
        futureStage.style.transform = "";
    });
}
/* 2027 STRATEGY CLICK INTERACTION */

const strategyPanels = document.querySelectorAll(".future-panel");
const futureInfo = document.getElementById("futureInfo");

strategyPanels.forEach((panel) => {
    panel.addEventListener("click", () => {

        strategyPanels.forEach((item) => {
            item.classList.remove("selected");
        });

        panel.classList.add("selected");

        if (futureInfo) {
            futureInfo.innerHTML = `
                <span>${panel.textContent}</span>
                <p>${panel.dataset.info}</p>
            `;
        }
    });
});
/* 2027 PORTAL 3D MOUSE EFFECT */

const futurePortal = document.querySelector(".future-2027-link");

if (futurePortal) {
    futurePortal.addEventListener("mousemove", (e) => {
        const rect = futurePortal.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        futurePortal.style.transform =
            `perspective(1000px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-5px)`;
    });

    futurePortal.addEventListener("mouseleave", () => {
        futurePortal.style.transform =
            "perspective(1000px) rotateX(4deg)";
    });
}