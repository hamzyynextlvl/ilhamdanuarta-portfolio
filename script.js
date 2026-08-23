/* =========================================================
   ILHAM DANUARTA
   PORTFOLIO JAVASCRIPT
========================================================= */


/* =========================================================
   CERTIFICATE MODAL
========================================================= */

const certificateModal =
    document.getElementById(
        "certificateModal"
    );


const certificateImage =
    document.getElementById(
        "certificateImage"
    );


const certificateFullSize =
    document.getElementById(
        "certificateFullSize"
    );


/* =========================================================
   OPEN CERTIFICATE
========================================================= */

function openCertificate(imagePath) {

    if (
        !certificateModal ||
        !certificateImage
    ) {
        return;
    }


    certificateImage.src =
        imagePath;


    certificateFullSize.href =
        imagePath;


    certificateModal.classList.add(
        "active"
    );


    certificateModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE CERTIFICATE
========================================================= */

function closeCertificate() {

    if (!certificateModal) {
        return;
    }


    certificateModal.classList.remove(
        "active"
    );


    certificateModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";


    setTimeout(
        function () {

            if (certificateImage) {

                certificateImage.src =
                    "";

            }


            if (certificateFullSize) {

                certificateFullSize.href =
                    "#";

            }

        },
        300
    );

}


/* =========================================================
   CLICK OUTSIDE MODAL
========================================================= */

if (certificateModal) {

    certificateModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                certificateModal
            ) {

                closeCertificate();

            }

        }
    );

}


/* =========================================================
   ESC KEY
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            certificateModal &&
            certificateModal.classList.contains(
                "active"
            )
        ) {

            closeCertificate();

        }

    }
);


/* =========================================================
   CERTIFICATE IMAGE ERROR
========================================================= */

if (certificateImage) {

    certificateImage.addEventListener(
        "error",
        function () {

            this.alt =
                "Certificate image could not be loaded.";

        }
    );

}


/* =========================================================
   NAVIGATION ACTIVE STATE
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );

const navLinks =
    document.querySelectorAll(
        ".nav-menu a"
    );


window.addEventListener(
    "scroll",
    function () {

        let currentSection = "";


        sections.forEach(
            function (section) {

                const sectionTop =
                    section.offsetTop - 120;


                const sectionHeight =
                    section.offsetHeight;


                if (
                    window.scrollY >=
                        sectionTop &&
                    window.scrollY <
                        sectionTop +
                        sectionHeight
                ) {

                    currentSection =
                        section.getAttribute(
                            "id"
                        );

                }

            }
        );


        navLinks.forEach(
            function (link) {

                link.classList.remove(
                    "active"
                );


                if (
                    link.getAttribute(
                        "href"
                    ) ===
                    "#" +
                    currentSection
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);