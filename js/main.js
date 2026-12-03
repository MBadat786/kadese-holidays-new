/* =========================================================
   KADESE HOLIDAYS
   Main JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }



    /* =====================================================
       SITE LOADER
       ===================================================== */

    const loader = document.querySelector(".site-loader");

    const finishLoading = () => {

        if (loader) {
            loader.classList.add("loaded");
        }

        document.body.classList.add("page-loaded");

    };


    window.addEventListener("load", () => {

        setTimeout(finishLoading, 1700);

    });


    /* Fallback in case load event has already fired */

    if (document.readyState === "complete") {

        setTimeout(finishLoading, 1700);

    }



    /* =====================================================
       HEADER ON SCROLL
       ===================================================== */

    const header = document.querySelector(".site-header");

    const updateHeader = () => {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    };


    updateHeader();

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );



    /* =====================================================
       MOBILE MENU
       ===================================================== */

    const menuToggle =
        document.querySelector(".menu-toggle");

    const mobileMenu =
        document.querySelector(".mobile-menu");

    const menuClose =
        document.querySelector(".mobile-menu-close");

    const mobileLinks =
        document.querySelectorAll(".mobile-menu nav a");


    const openMenu = () => {

        if (!mobileMenu) return;

        mobileMenu.classList.add("active");

        document.body.classList.add("menu-open");

    };


    const closeMenu = () => {

        if (!mobileMenu) return;

        mobileMenu.classList.remove("active");

        document.body.classList.remove("menu-open");

    };


    if (menuToggle) {

        menuToggle.addEventListener(
            "click",
            openMenu
        );

    }


    if (menuClose) {

        menuClose.addEventListener(
            "click",
            closeMenu
        );

    }


    mobileLinks.forEach(link => {

        link.addEventListener(
            "click",
            closeMenu
        );

    });


    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        }
    );



    /* =====================================================
       SCROLL REVEALS
       ===================================================== */

    const reveals =
        document.querySelectorAll(".reveal");

    const imageReveals =
        document.querySelectorAll(".reveal-image");


    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target
                            .classList
                            .add("visible");

                        revealObserver
                            .unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin:
                    "0px 0px -40px 0px"
            }

        );


    reveals.forEach(element => {

        revealObserver.observe(element);

    });


    imageReveals.forEach(element => {

        revealObserver.observe(element);

    });



    /* =====================================================
       STAGGER DETAIL CARDS
       ===================================================== */

    const detailCards =
        document.querySelectorAll(".detail-card");

    detailCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 80}ms`;

    });



    /* =====================================================
       STAGGER AMENITIES
       ===================================================== */

    const amenities =
        document.querySelectorAll(".amenity");

    amenities.forEach((item, index) => {

        item.style.transitionDelay =
            `${index * 55}ms`;

    });



    /* =====================================================
       IMAGE PERFORMANCE
       ===================================================== */

    const images =
        document.querySelectorAll("img");


    images.forEach((image, index) => {

        /*
        Keep the hero / first important image
        loading immediately.
        */

        if (index === 0) {

            image.loading = "eager";

            image.fetchPriority = "high";

            return;

        }


        image.loading = "lazy";

        image.decoding = "async";

    });



    /* =====================================================
       BOOKING DATE LOGIC
       ===================================================== */

    const checkIn =
        document.querySelector(
            'input[name="checkin"]'
        );

    const checkOut =
        document.querySelector(
            'input[name="checkout"]'
        );


    const formatDate = date => {

        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                date.getDate()
            ).padStart(2, "0");


        return `${year}-${month}-${day}`;

    };


    if (checkIn && checkOut) {

        const today =
            new Date();

        today.setHours(0, 0, 0, 0);


        checkIn.min =
            formatDate(today);


        const tomorrow =
            new Date(today);

        tomorrow.setDate(
            tomorrow.getDate() + 1
        );


        checkOut.min =
            formatDate(tomorrow);


        checkIn.addEventListener(
            "change",
            () => {

                if (!checkIn.value) return;


                const selected =
                    new Date(
                        `${checkIn.value}T00:00:00`
                    );


                const minimumCheckout =
                    new Date(selected);


                minimumCheckout.setDate(
                    minimumCheckout.getDate() + 1
                );


                checkOut.min =
                    formatDate(
                        minimumCheckout
                    );


                if (
                    checkOut.value &&
                    checkOut.value <
                    checkOut.min
                ) {

                    checkOut.value = "";

                }

            }
        );

    }



    /* =====================================================
       SUBTLE IMAGE PARALLAX
       Desktop only
       ===================================================== */

    const parallaxImages =
        document.querySelectorAll(
            ".location-image img, .final-booking-image img"
        );


    const updateParallax = () => {

        if (window.innerWidth < 900) {
            return;
        }


        parallaxImages.forEach(image => {

            const parent =
                image.parentElement;

            const rect =
                parent.getBoundingClientRect();


            if (
                rect.bottom > 0 &&
                rect.top < window.innerHeight
            ) {

                const movement =
                    (
                        rect.top -
                        window.innerHeight / 2
                    ) * -.025;


                image.style.transform =
                    `scale(1.05) translateY(${movement}px)`;

            }

        });

    };


    window.addEventListener(
        "scroll",
        updateParallax,
        { passive: true }
    );


    updateParallax();



    /* =====================================================
       REDUCED MOTION
       ===================================================== */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    if (reducedMotion.matches) {

        reveals.forEach(element => {

            element.classList.add("visible");

        });


        imageReveals.forEach(element => {

            element.classList.add("visible");

        });

    }


});
















/* =========================================================
   KADESE BOOKING REQUEST
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("bookingRequestForm");

    if (!form) return;


    const checkin = document.getElementById("requestCheckin");
    const checkout = document.getElementById("requestCheckout");
    const guests = document.getElementById("requestGuests");
    const name = document.getElementById("requestName");
    const phone = document.getElementById("requestPhone");
    const email = document.getElementById("requestEmail");
    const message = document.getElementById("requestMessage");

    const whatsappButton =
        document.getElementById("sendWhatsApp");

    const emailButton =
        document.getElementById("sendEmail");


    /* =====================================================
       DATE SETTINGS
       ===================================================== */

    const today = new Date();

    const todayString =
        today.toISOString().split("T")[0];

    checkin.min = todayString;


    checkin.addEventListener("change", () => {

        if (!checkin.value) return;

        const selectedDate =
            new Date(checkin.value + "T00:00:00");

        selectedDate.setDate(
            selectedDate.getDate() + 1
        );

        const minimumCheckout =
            selectedDate.toISOString().split("T")[0];

        checkout.min = minimumCheckout;


        if (
            checkout.value &&
            checkout.value < minimumCheckout
        ) {
            checkout.value = "";
        }

    });


    /* =====================================================
       FORMAT DATE
       ===================================================== */

    function formatBookingDate(dateValue) {

        if (!dateValue) return "";

        const date =
            new Date(dateValue + "T00:00:00");

        return date.toLocaleDateString(
            "en-ZA",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

    }


    /* =====================================================
       VALIDATE
       ===================================================== */

    function validateBookingForm() {

        if (!form.checkValidity()) {

            form.reportValidity();

            return false;

        }

        return true;

    }


    /* =====================================================
       BUILD MESSAGE
       ===================================================== */

    function buildBookingMessage() {

        const checkinText =
            formatBookingDate(checkin.value);

        const checkoutText =
            formatBookingDate(checkout.value);


        let bookingMessage =
`Hi Kadese Holidays,

I'd like to enquire about a stay at Kadese Holidays North Beach.

BOOKING REQUEST

Check-in: ${checkinText}
Check-out: ${checkoutText}
Guests: ${guests.value}

GUEST DETAILS

Name: ${name.value}
Phone: ${phone.value}
Email: ${email.value}`;


        if (message.value.trim()) {

            bookingMessage +=
`

MESSAGE

${message.value.trim()}`;

        }


        bookingMessage +=
`

Please confirm availability and the booking details.

Thank you.`;


        return bookingMessage;

    }


    /* =====================================================
       WHATSAPP
       ===================================================== */

    whatsappButton.addEventListener(
        "click",
        () => {

            if (!validateBookingForm()) {
                return;
            }


            const bookingMessage =
                buildBookingMessage();


            const whatsappNumber =
                "27837638244";


            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;


            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        }
    );


    /* =====================================================
       EMAIL
       ===================================================== */

    emailButton.addEventListener(
        "click",
        () => {

            if (!validateBookingForm()) {
                return;
            }


            const bookingMessage =
                buildBookingMessage();


            const emailAddress =
                "reservations@kadeseholidays.co.za";


            const subject =
                `Booking Request - ${formatBookingDate(checkin.value)} to ${formatBookingDate(checkout.value)}`;


            const mailtoURL =
                `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bookingMessage)}`;


            window.location.href =
                mailtoURL;

        }
    );

});








/* =========================================================
   KADESE CUSTOM DATE PICKER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof flatpickr === "undefined") return;

    const checkinInput =
        document.getElementById("requestCheckin");

    const checkoutInput =
        document.getElementById("requestCheckout");

    if (!checkinInput || !checkoutInput) return;


    const checkoutCalendar = flatpickr(
        checkoutInput,
        {
            minDate: "today",

            dateFormat: "Y-m-d",

            altInput: true,
            altFormat: "d F Y",

            disableMobile: true,

            monthSelectorType: "static"
        }
    );


    flatpickr(
        checkinInput,
        {
            minDate: "today",

            dateFormat: "Y-m-d",

            altInput: true,
            altFormat: "d F Y",

            disableMobile: true,

            monthSelectorType: "static",

            onChange: function(selectedDates) {

                if (!selectedDates.length) return;

                const minimumCheckout =
                    new Date(selectedDates[0]);

                minimumCheckout.setDate(
                    minimumCheckout.getDate() + 1
                );

                checkoutCalendar.set(
                    "minDate",
                    minimumCheckout
                );


                if (
                    checkoutCalendar.selectedDates.length &&
                    checkoutCalendar.selectedDates[0] <
                    minimumCheckout
                ) {

                    checkoutCalendar.clear();

                }

            }
        }
    );

});


/* =========================================================
   HOMEPAGE CUSTOM DATE PICKER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof flatpickr === "undefined") return;

    const homeCheckin =
        document.querySelector('.booking-bar input[name="checkin"]');

    const homeCheckout =
        document.querySelector('.booking-bar input[name="checkout"]');

    if (!homeCheckin || !homeCheckout) return;


    const homeCheckoutCalendar = flatpickr(
        homeCheckout,
        {
            minDate: "today",

            dateFormat: "Y-m-d",

            altInput: true,
            altFormat: "d M Y",

            disableMobile: true,

            monthSelectorType: "static"
        }
    );


    flatpickr(
        homeCheckin,
        {
            minDate: "today",

            dateFormat: "Y-m-d",

            altInput: true,
            altFormat: "d M Y",

            disableMobile: true,

            monthSelectorType: "static",

            onChange: function(selectedDates) {

                if (!selectedDates.length) return;

                const minimumCheckout =
                    new Date(selectedDates[0]);

                minimumCheckout.setDate(
                    minimumCheckout.getDate() + 1
                );

                homeCheckoutCalendar.set(
                    "minDate",
                    minimumCheckout
                );

                if (
                    homeCheckoutCalendar.selectedDates.length &&
                    homeCheckoutCalendar.selectedDates[0] <
                    minimumCheckout
                ) {
                    homeCheckoutCalendar.clear();
                }

            }
        }
    );

});