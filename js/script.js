
// =========================================================
// FATEMEH BABAEI - PORTFOLIO
// Main JavaScript
// =========================================================


// =========================================================
// DOM ELEMENTS
// =========================================================

const languageToggle =
    document.getElementById("languageToggle");

const themeToggle =
    document.getElementById("themeToggle");

const translatableElements =
    document.querySelectorAll(
        "[data-en][data-fa]"
    );


// =========================================================
// LANGUAGE SYSTEM
// =========================================================

let currentLanguage =
    localStorage.getItem("language") || "en";


function changeLanguage(language) {

    translatableElements.forEach((element) => {

        const translatedText =
            element.getAttribute(
                `data-${language}`
            );

        if (translatedText) {

            element.textContent =
                translatedText;

        }

    });


    document.documentElement.lang =
        language;


    document.documentElement.dir =
        language === "fa"
            ? "rtl"
            : "ltr";


    if (languageToggle) {

        languageToggle.textContent =
            language === "en"
                ? "FA"
                : "EN";

    }


    localStorage.setItem(
        "language",
        language
    );


    currentLanguage =
        language;
}


// =========================================================
// LANGUAGE TOGGLE
// =========================================================

if (languageToggle) {

    languageToggle.addEventListener(
        "click",
        () => {

            const newLanguage =
                currentLanguage === "en"
                    ? "fa"
                    : "en";


            changeLanguage(
                newLanguage
            );

        }
    );

}


changeLanguage(
    currentLanguage
);


// =========================================================
// THEME SYSTEM
// =========================================================

let currentTheme =
    localStorage.getItem("theme") || "dark";


// =========================================================
// CHANGE THEME
// =========================================================

function changeTheme(theme) {

    if (theme === "light") {

        document.body.classList.add(
            "light-theme"
        );

        if (themeToggle) {

            themeToggle.textContent =
                "☀";

        }

    } else {

        document.body.classList.remove(
            "light-theme"
        );

        if (themeToggle) {

            themeToggle.textContent =
                "☾";

        }

    }


    localStorage.setItem(
        "theme",
        theme
    );


    currentTheme =
        theme;
}


// =========================================================
// THEME TOGGLE
// =========================================================

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            const newTheme =
                currentTheme === "dark"
                    ? "light"
                    : "dark";


            changeTheme(
                newTheme
            );

        }
    );

}


// =========================================================
// INITIAL THEME
// =========================================================

changeTheme(
    currentTheme
);


// =========================================================
// SCROLL REVEAL
// =========================================================


// Select elements that should appear on scroll

const revealElements =
    document.querySelectorAll(
        ".section-header, " +
        ".about-content, " +
        ".skill-card, " +
        ".project-card, " +
        ".building-item, " +
        ".contact-links"
    );


// Create Intersection Observer

const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "reveal",
                        "active"
                    );


                    // Stop observing after animation

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


// Start observing

revealElements.forEach((element) => {

    revealObserver.observe(element);

});


// =========================================================
// NAVBAR SCROLL EFFECT
// =========================================================


const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    () => {

        if (!navbar) return;


        if (window.scrollY > 40) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    },
    { passive: true }
);




// =========================================================
// RESEARCH & PUBLICATIONS
// =========================================================

const scholarProfileUrl =
    "https://scholar.google.com/citations?hl=en&user=-J9nUtsAAAAJ&view_op=list_works&sortby=pubdate";


const publications = [

    /*
     * Add your Google Scholar publications here.
     *
     * Example:
     *
     * {
     *     title: "Your Paper Title",
     *     authors: "Your Name, Co-Author",
     *     year: "2026",
     *     type: "Journal Article",
     *     journal: "Journal Name",
     *     link: "https://...",
     *     tag: "Machine Learning"
     * }
     */

];


const publicationsGrid =
    document.getElementById(
        "publicationsGrid"
    );


function renderPublications() {

    if (!publicationsGrid) return;


    if (publications.length === 0) {

        publicationsGrid.innerHTML = `

            <article class="publication-card">

                <div class="publication-meta">

                    <span class="publication-type">
                        Research
                    </span>

                    <span class="publication-year">
                        2026
                    </span>

                </div>


                <h3>

                    Exploring AI, Machine Learning
                    & Bioinformatics

                </h3>


                <p class="publication-authors">

                    Research publications and
                    academic work will be added here.

                </p>


                <p class="publication-journal">

                    View the complete publication
                    list on Google Scholar.

                </p>


                <div class="publication-footer">

                    <a
                        href="${scholarProfileUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="publication-link"
                    >
                        View Google Scholar →
                    </a>

                    <span class="publication-tag">
                        Research
                    </span>

                </div>

            </article>

        `;

        return;
    }


    publicationsGrid.innerHTML =
        publications
            .map((publication) => `

                <article
                    class="publication-card"
                >

                    <div
                        class="publication-meta"
                    >

                        <span
                            class="publication-type"
                        >
                            ${publication.type}
                        </span>

                        <span
                            class="publication-year"
                        >
                            ${publication.year}
                        </span>

                    </div>


                    <h3>
                        ${publication.title}
                    </h3>


                    <p
                        class="publication-authors"
                    >
                        ${publication.authors}
                    </p>


                    <p
                        class="publication-journal"
                    >
                        ${publication.journal}
                    </p>


                    <div
                        class="publication-footer"
                    >

                        <a
                            href="${publication.link || scholarProfileUrl}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="publication-link"
                        >
                            View Publication →
                        </a>

                        <span
                            class="publication-tag"
                        >
                            ${publication.tag || "Research"}
                        </span>

                    </div>

                </article>

            `)
            .join("");

}


renderPublications();