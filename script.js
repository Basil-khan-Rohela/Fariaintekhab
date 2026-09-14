"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // =========================================================
    // MENU
    // =========================================================

    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", () => {

            const active = nav.classList.toggle("active");

            menuToggle.textContent = active ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(active)
            );

        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // =========================================================
    // FOOTER YEAR
    // =========================================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =========================================================
    // PROJECT SYSTEM
    // =========================================================

    initProjectSystem();

});


// =================================================================
// PROJECT DATA
// =================================================================

const projects = {

    // =============================================================
    // MAIN PROJECTS
    // =============================================================

    main: [

        {
            id: "fashion",
            title: "Fashion Illustration",
            description: "Explore my fashion illustration projects.",
            type: "folder",

            image: "images/Fashion_illustration.jpeg"
        },

        {
            id: "sewing",
            title: "Sewing Assignment",
            description: "Explore my sewing assignment work.",
            type: "gallery",

            images: [
                "images/Sweing_assigments.jpeg",
                "images/Mood_Board/mood_board1.jpeg",
                "images/Mood_Board/mood_board2.jpeg",
                "images/Mood_Board/mood_board3.jpeg",
                "images/Mood_Board/mood_board4.jpeg",
                "images/Mood_Board/mood_board5.jpeg",
                "images/Mood_Board/mood_board6.jpeg",
                "images/Mood_Board/mood_board7.jpeg",
                "images/Mood_Board/mood_board8.jpeg",
                "images/Mood_Board/mood_board9.jpeg",
                "images/Mood_Board/mood_board10.jpeg",
                "images/Mood_Board/mood_board11.jpeg",
                "images/Mood_Board/mood_board12.jpeg",
                "images/Mood_Board/mood_board13.jpeg",
                "images/Mood_Board/mood_board14.jpeg",
                "images/Mood_Board/mood_board15.jpeg",
                "images/Mood_Board/mood_board16.jpeg",
            ]
        },

        {
            id: "digital",
            title: "Digital Illustration",
            description: "Explore my digital illustration work.",
            type: "gallery",

            images: [
                "images/Digital_Illustration/Digital1.jpeg",
                "images/Digital_Illustration/Digital2.jpeg",
                "images/Digital_Illustration/Digital3.jpeg",
                "images/Digital_Illustration/Digital4.jpeg",
                "images/Digital_Illustration/Digital5.jpeg",
                "images/Digital_Illustration/Digital6.jpeg",
                "images/Digital_Illustration/Digital7.jpeg",
                "images/Digital_Illustration/Digital8.jpeg",
            ]
        },

        {
            id: "thesis",
            title: "Mini Thesis",
            description: "Explore my mini thesis project.",
            type: "gallery",

            images: [
                "images/Mini_Thesis/mini_thesis1.jpeg",
                "images/Mini_Thesis/mini_thesis2.jpeg",
                "images/Mini_Thesis/mini_thesis3.jpeg",
                "images/Mini_Thesis/mini_thesis4.jpeg",
                "images/Mini_Thesis/mini_thesis5.jpeg",
                "images/Mini_Thesis/mini_thesis6.jpeg",
                "images/Mini_Thesis/mini_thesis7.jpeg",
                "images/Mini_Thesis/mini_thesis8.jpeg",
            ]
        }

    ],


    // =============================================================
    // FASHION ILLUSTRATION
    // =============================================================

    fashion: [

        {
            id: "street",
            title: "Street Fashion",
            description: "Street Fashion collection.",
            type: "gallery",

            images: [
                "images/Street_Fashion/street1.jpeg",
                "images/Street_Fashion/street2.jpeg",
                "images/Street_Fashion/street3.jpeg",
                "images/Street_Fashion/street4.jpeg",
            ]
        },

        {
            id: "gothic",
            title: "Gothic Fashion",
            description: "Gothic Fashion collection.",
            type: "gallery",

            images: [
                "images/Gothic/Gothic1.jpeg",
                "images/Gothic/Gothic2.jpeg",
                "images/Gothic/Gothic3.jpeg",
                "images/Gothic/Gothic4.jpeg",
                "images/Gothic/Gothic5.jpeg",
            ]
        },

        {
            id: "ruby",
            title: "Red Ruby",
            description: "Red Ruby Fashion collection.",
            type: "gallery",

            images: [
                "images/Red-Ruby/Red_Ruby1.jpeg",
                "images/Red-Ruby/Red_Ruby2.jpeg",
                "images/Red-Ruby/Red_Ruby3.jpeg",
                "images/Red-Ruby/Red_Ruby4.jpeg",
                "images/Red-Ruby/Red_Ruby5.jpeg",
                "images/Red-Ruby/Red_Ruby6.jpeg",
                "images/Red-Ruby/Red_Ruby7.jpeg"
            ]
        },

        {
            id: "sugar-skull",
            title: "Mexican Sugar Skull",
            description: "Mexican Sugar Skull collection.",
            type: "gallery",

            images: [
                "images/Sugar_Skull/maxican1.jpeg",
                "images/Sugar_Skull/maxican2.jpeg",
                "images/Sugar_Skull/maxican3.jpeg",
                "images/Sugar_Skull/maxican4.jpeg",
                "images/Sugar_Skull/maxican5.jpeg",
                "images/Sugar_Skull/maxican6.jpeg",
                // "images/Sugar_Skull/maxican7.jpeg"
            ]
        }

    ]

};


// =================================================================
// PROJECT SYSTEM
// =================================================================

function initProjectSystem() {

    const projectGrid =
        document.getElementById("projectGrid");

    const projectTitle =
        document.getElementById("projectTitle");

    const projectDescription =
        document.getElementById("projectDescription");

    const backButton =
        document.getElementById("backButton");

    const breadcrumb =
        document.getElementById("breadcrumb");


    if (!projectGrid) {
        return;
    }


    // =============================================================
    // LIGHTBOX
    // =============================================================

    let lightbox =
        document.getElementById("imageLightbox");

    let lightboxImage =
        document.getElementById("lightboxImage");

    let closeLightbox =
        document.getElementById("closeLightbox");

    let prevImage =
        document.getElementById("prevImage");

    let nextImage =
        document.getElementById("nextImage");

    let currentImageNumber =
        document.getElementById("currentImageNumber");

    let totalImages =
        document.getElementById("totalImages");


    // =============================================================
    // CREATE LIGHTBOX IF HTML DOESN'T HAVE IT
    // =============================================================

    if (!lightbox) {

        lightbox = document.createElement("div");

        lightbox.id = "imageLightbox";

        lightbox.className = "image-lightbox";

        lightbox.innerHTML = `

            <button
                id="closeLightbox"
                class="lightbox-close"
                aria-label="Close"
            >
                ×
            </button>

            <button
                id="prevImage"
                class="lightbox-prev"
                aria-label="Previous"
            >
                ❮
            </button>

            <div class="lightbox-content">

                <img
                    id="lightboxImage"
                    src=""
                    alt=""
                >

                <div class="lightbox-counter">

                    <span id="currentImageNumber">
                        1
                    </span>

                    /

                    <span id="totalImages">
                        1
                    </span>

                </div>

            </div>

            <button
                id="nextImage"
                class="lightbox-next"
                aria-label="Next"
            >
                ❯
            </button>

        `;

        document.body.appendChild(lightbox);


        closeLightbox =
            document.getElementById("closeLightbox");

        lightboxImage =
            document.getElementById("lightboxImage");

        prevImage =
            document.getElementById("prevImage");

        nextImage =
            document.getElementById("nextImage");

        currentImageNumber =
            document.getElementById(
                "currentImageNumber"
            );

        totalImages =
            document.getElementById(
                "totalImages"
            );

    }


    // =============================================================
    // NAVIGATION
    // =============================================================

    let navigationStack = [

        {
            id: "main",
            title: "My Projects"
        }

    ];


    // =============================================================
    // LIGHTBOX STATE
    // =============================================================

    let currentImages = [];

    let currentIndex = 0;

    let currentGalleryTitle = "";


    // =============================================================
    // RENDER
    // =============================================================

    function renderProjects(projectId) {

        const list =
            projects[projectId];

        if (!list) {
            return;
        }


        projectGrid.innerHTML = "";


        list.forEach((project, index) => {

            const card =
                document.createElement("div");

            card.className =
                "project-card";


            // =====================================================
            // CARD IMAGE
            // =====================================================

            let thumbnail = "";

            if (
                project.type === "gallery" &&
                project.images &&
                project.images.length
            ) {

                thumbnail =
                    project.images[0];

            }

            else {

                thumbnail =
                    project.image || "";

            }


            // =====================================================
            // CARD
            // =====================================================

            card.innerHTML = `

                <div class="project-card-image">

                    <img
                        src="${thumbnail}"
                        alt="${project.title}"
                        loading="lazy"
                    >

                </div>

                <div class="card-overlay"></div>

                <div class="card-content">

                    <span class="card-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>
                        ${project.title}
                    </h3>

                    <p>
                        ${project.description || ""}
                    </p>

                </div>

            `;


            // =====================================================
            // IMAGE FALLBACK
            // =====================================================

            const img =
                card.querySelector("img");

            if (img) {

                img.addEventListener(
                    "error",
                    function () {

                        this.style.display =
                            "none";

                    }
                );

            }


            // =====================================================
            // CLICK
            // =====================================================

            card.addEventListener(
                "click",
                () => {

                    // ---------------------------------------------
                    // FOLDER
                    // ---------------------------------------------

                    if (
                        project.type === "folder"
                    ) {

                        openFolder(
                            project.id,
                            project.title
                        );

                        return;
                    }


                    // ---------------------------------------------
                    // GALLERY
                    // ---------------------------------------------

                    if (
                        project.type === "gallery"
                    ) {

                        openGallery(
                            project.images,
                            project.title
                        );

                    }

                }
            );


            // =====================================================
            // KEYBOARD
            // =====================================================

            card.setAttribute(
                "tabindex",
                "0"
            );

            card.setAttribute(
                "role",
                "button"
            );


            card.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        card.click();

                    }

                }
            );


            projectGrid.appendChild(card);

        });

    }


    // =============================================================
    // OPEN FOLDER
    // =============================================================

    function openFolder(id, title) {

        if (!projects[id]) {
            return;
        }


        navigationStack.push({

            id: id,

            title: title

        });


        renderProjects(id);

        updateNavigation();

        scrollToProjects();

    }


    // =============================================================
    // OPEN GALLERY
    // =============================================================

    function openGallery(images, title) {

        if (
            !images ||
            !images.length
        ) {

            return;
        }


        currentImages =
            images;

        currentIndex =
            0;

        currentGalleryTitle =
            title;


        showImage();

    }


    // =============================================================
    // SHOW IMAGE
    // =============================================================

    function showImage() {

        if (
            !lightbox ||
            !lightboxImage ||
            !currentImages.length
        ) {

            return;
        }


        lightboxImage.src =
            currentImages[currentIndex];

        lightboxImage.alt =
            currentGalleryTitle;


        if (currentImageNumber) {

            currentImageNumber.textContent =
                currentIndex + 1;

        }


        if (totalImages) {

            totalImages.textContent =
                currentImages.length;

        }


        lightbox.classList.add("active");

        document.body.style.overflow =
            "hidden";


        // Only show arrows when there
        // is more than one image.

        if (currentImages.length > 1) {

            if (prevImage) {
                prevImage.style.display = "block";
            }

            if (nextImage) {
                nextImage.style.display = "block";
            }

        }

        else {

            if (prevImage) {
                prevImage.style.display = "none";
            }

            if (nextImage) {
                nextImage.style.display = "none";
            }

        }

    }


    // =============================================================
    // NEXT
    // =============================================================

    if (nextImage) {

        nextImage.addEventListener(
            "click",
            event => {

                event.stopPropagation();


                if (
                    currentImages.length <= 1
                ) {

                    return;

                }


                currentIndex++;


                if (
                    currentIndex >=
                    currentImages.length
                ) {

                    currentIndex = 0;

                }


                showImage();

            }
        );

    }


    // =============================================================
    // PREVIOUS
    // =============================================================

    if (prevImage) {

        prevImage.addEventListener(
            "click",
            event => {

                event.stopPropagation();


                if (
                    currentImages.length <= 1
                ) {

                    return;

                }


                currentIndex--;


                if (currentIndex < 0) {

                    currentIndex =
                        currentImages.length - 1;

                }


                showImage();

            }
        );

    }


    // =============================================================
    // CLOSE LIGHTBOX
    // =============================================================

    function closeImage() {

        if (!lightbox) {
            return;
        }


        lightbox.classList.remove(
            "active"
        );


        document.body.style.overflow =
            "";


        if (lightboxImage) {

            lightboxImage.src = "";

        }

    }


    if (closeLightbox) {

        closeLightbox.addEventListener(
            "click",
            closeImage
        );

    }


    // =============================================================
    // CLICK OUTSIDE
    // =============================================================

    if (lightbox) {

        lightbox.addEventListener(
            "click",
            event => {

                if (
                    event.target === lightbox
                ) {

                    closeImage();

                }

            }
        );

    }


    // =============================================================
    // KEYBOARD
    // =============================================================

    document.addEventListener(
        "keydown",
        event => {

            if (
                !lightbox ||
                !lightbox.classList.contains(
                    "active"
                )
            ) {

                return;
            }


            // ESC
            if (
                event.key === "Escape"
            ) {

                closeImage();

            }


            // RIGHT
            if (
                event.key === "ArrowRight"
            ) {

                if (nextImage) {
                    nextImage.click();
                }

            }


            // LEFT
            if (
                event.key === "ArrowLeft"
            ) {

                if (prevImage) {
                    prevImage.click();
                }

            }

        }
    );


    // =============================================================
    // BACK BUTTON
    // =============================================================

    if (backButton) {

        backButton.addEventListener(
            "click",
            () => {

                if (
                    navigationStack.length <= 1
                ) {

                    return;
                }


                navigationStack.pop();


                const previous =
                    navigationStack[
                        navigationStack.length - 1
                    ];


                renderProjects(
                    previous.id
                );

                updateNavigation();

                scrollToProjects();

            }
        );

    }


    // =============================================================
    // NAVIGATION / BREADCRUMB
    // =============================================================

    function updateNavigation() {

        const current =
            navigationStack[
                navigationStack.length - 1
            ];


        // ---------------------------------------------------------
        // TITLE
        // ---------------------------------------------------------

        if (projectTitle) {

            projectTitle.textContent =
                current.title;

        }


        // ---------------------------------------------------------
        // DESCRIPTION
        // ---------------------------------------------------------

        if (projectDescription) {

            if (
                navigationStack.length === 1
            ) {

                projectDescription.textContent =
                    "Explore my creative work and discover each project in detail.";

            }

            else {

                projectDescription.textContent =
                    `Explore ${current.title}.`;

            }

        }


        // ---------------------------------------------------------
        // BACK BUTTON
        // ---------------------------------------------------------

        if (backButton) {

            if (
                navigationStack.length > 1
            ) {

                backButton.style.display =
                    "flex";

            }

            else {

                backButton.style.display =
                    "none";

            }

        }


        // ---------------------------------------------------------
        // BREADCRUMB
        // ---------------------------------------------------------

        if (breadcrumb) {

            breadcrumb.innerHTML = "";


            navigationStack.forEach(
                (item, index) => {

                    const span =
                        document.createElement("span");


                    span.textContent =
                        item.title;


                    // Previous items clickable
                    if (
                        index <
                        navigationStack.length - 1
                    ) {

                        span.classList.add(
                            "breadcrumb-link"
                        );


                        span.addEventListener(
                            "click",
                            () => {

                                navigationStack =
                                    navigationStack.slice(
                                        0,
                                        index + 1
                                    );


                                const target =
                                    navigationStack[
                                        navigationStack.length - 1
                                    ];


                                renderProjects(
                                    target.id
                                );

                                updateNavigation();

                                scrollToProjects();

                            }
                        );

                    }


                    breadcrumb.appendChild(
                        span
                    );


                    // Separator
                    if (
                        index <
                        navigationStack.length - 1
                    ) {

                        const separator =
                            document.createElement("i");

                        separator.className =
                            "fa-solid fa-chevron-right";


                        breadcrumb.appendChild(
                            separator
                        );

                    }

                }
            );

        }

    }


    // =============================================================
    // SCROLL
    // =============================================================

    function scrollToProjects() {

        const section =
            document.getElementById(
                "projects"
            );


        if (section) {

            section.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    }


    // =============================================================
    // INITIAL LOAD
    // =============================================================

    renderProjects("main");

    updateNavigation();

}







/* =========================================================
   📱 MOBILE SWIPE
========================================================= */

let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;

if (lightbox) {

    lightbox.addEventListener(
        "touchstart",
        event => {

            if (!event.touches.length) {
                return;
            }

            touchStartX =
                event.touches[0].clientX;

            touchStartY =
                event.touches[0].clientY;

        },
        { passive: true }
    );


    lightbox.addEventListener(
        "touchend",
        event => {

            if (!event.changedTouches.length) {
                return;
            }

            touchEndX =
                event.changedTouches[0].clientX;

            touchEndY =
                event.changedTouches[0].clientY;


            handleSwipe();

        },
        { passive: true }
    );

}


/* =========================================================
   HANDLE SWIPE
========================================================= */

function handleSwipe() {

    const deltaX =
        touchEndX - touchStartX;

    const deltaY =
        touchEndY - touchStartY;


    /*
       Ignore vertical scrolling.
       Only horizontal swipe counts.
    */

    if (
        Math.abs(deltaX) <
        50
    ) {
        return;
    }


    if (
        Math.abs(deltaX) <
        Math.abs(deltaY)
    ) {
        return;
    }


    /* Swipe LEFT → NEXT */

    if (deltaX < 0) {

        if (nextImage) {
            nextImage.click();
        }

    }


    /* Swipe RIGHT → PREVIOUS */

    else {

        if (prevImage) {
            prevImage.click();
        }

    }

}







// =========================================================
// CONTACT FORM → WHATSAPP
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    const contactForm =
        document.getElementById("contactForm");

    if (!contactForm) {
        return;
    }


    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();


        // =====================================================
        // GET FORM VALUES
        // =====================================================

        const name =
            document.getElementById("contactName").value.trim();

        const email =
            document.getElementById("contactEmail").value.trim();

        const message =
            document.getElementById("contactMessage").value.trim();


        // =====================================================
        // WHATSAPP MESSAGE
        // =====================================================

        const whatsappMessage =
`Assalam-o-Alaikum Faria,

I would like to get in touch with you.

Name: ${name}
Email: ${email}

Message:
${message}

Thank you.`;


        // =====================================================
        // WHATSAPP NUMBER
        // Pakistan number without 0 or +
        // =====================================================

        const whatsappNumber =
            "923130275308";


        // =====================================================
        // CREATE WHATSAPP URL
        // =====================================================

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        // =====================================================
        // OPEN WHATSAPP
        // =====================================================

        window.open(
            whatsappURL,
            "_blank"
        );

    });

});