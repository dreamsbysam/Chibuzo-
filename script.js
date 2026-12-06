const hamburger  = document.getElementById("hamburger");
const nav = document.querySelector(".navbar nav");
console.log(nav.classList.contains("active"));

hamburger.addEventListener("click", function(event) {
    event.stopPropagation();
    
    const isOpen = nav.classList.toggle("active");

    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);

});

document.addEventListener("click", function(event){
    if (!nav.contains(event.target) &&
        !hamburger.contains(event.target)) {

            nav.classList.remove("active");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        }
});

document.addEventListener("click", function(event) {
    if (!hamburger.contains(event.target) && !nav.contains(event.target)) {
        nav.classList.remove("active");
    }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        section.scrollIntoView({
            behavior: "smooth"
        });
    });
});

if (document.documentElement.classList.contains("intro-active")) {
    const introSkip = document.getElementById("intro-skip");
    const finishIntro = () => {
        if (!document.documentElement.classList.contains("intro-active")) return;
        window.clearTimeout(introTimeout);
        document.documentElement.classList.remove("intro-active");
        document.documentElement.classList.add("intro-finished");
        document.removeEventListener("keydown", handleIntroKeydown);
        if (document.activeElement === introSkip) {
            document.querySelector(".logo")?.focus({ preventScroll: true });
        }
    };

    const handleIntroKeydown = event => {
        if (event.key === "Escape") finishIntro();
    };

    const introTimeout = window.setTimeout(finishIntro, 1350);
    introSkip.addEventListener("click", finishIntro);
    document.addEventListener("keydown", handleIntroKeydown);
}

const videos = document.querySelectorAll(".preview-video");

videos.forEach(video => {
    video.addEventListener("play", () => {
        videos.forEach(otherVideo => {
            if (otherVideo !== video && !otherVideo.paused) {
                otherVideo.pause();
            }
        });
    });
});

const themeToggle = document.getElementById("theme-toggle");

// get the saved theme
const savedTheme = localStorage.getItem("theme");

// apply saved theme or use dark mode by default
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
} else {
    document.body.classList.remove("light-theme");
}

// switch themes when button is clicked
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    // check which theme is currently active
    if(document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }

});


const revealElements = document.querySelectorAll(
    ".section-heading, .about-image, .about-text, .contact, footer");

const projectCards = document.querySelectorAll(
    ".project-grid .project"
);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {
         
        if(entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }

    });
}, {
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px"
});

revealElements.forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});

projectCards.forEach((project, index) => {

    project.classList.add("reveal");

    project.style.setProperty(
        "--delay",
        `${index * 0.12}s`
    );

    observer.observe(project);

});

if (reduceMotion) {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("active"));
} else {
    const progressBar = document.querySelector(".scroll-progress");
    let progressTicking = false;

    const updateScrollProgress = () => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
        progressTicking = false;
    };

    window.addEventListener("scroll", () => {
        if (!progressTicking) {
            window.requestAnimationFrame(updateScrollProgress);
            progressTicking = true;
        }
    }, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    updateScrollProgress();
}


/*const videos = document.querySelectorAll(".preview-video");

videos.forEach(video => {

    video.addEventListener("mouseenter", () => {
        video.play().catch(error => {
            console.log("Video playback failed", error);
        });
    });

    video.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });
});*/
