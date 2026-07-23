$(document).ready(function () {

    // =========================
    // Slider 1
    // =========================
    $(".slide1").owlCarousel({
        loop: true,
        margin: 15,
        nav: true,
        dots: false,
        autoplay: false,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        navText: [
            '<img src="resources/images/package/left.png" alt="">',
            '<img src="resources/images/package/right.png" alt="">'
        ],
        responsive: {
            0: { items: 1.4 },
            381: { items: 1.4 },
            621: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });

    // =========================
    // Slider 2
    // =========================
    $(".slide2").owlCarousel({
        loop: true,
        margin: 15,
        nav: true,
        dots: false,
        autoplay: false,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        navText: [
            '<img src="resources/images/package/left.png" alt="">',
            '<img src="resources/images/package/right.png" alt="">'
        ],
        responsive: {
            0: { items: 1.4 },
            381: { items: 1.4 },
            621: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });

    // =========================
    // Slider 3
    // =========================
    $(".slide3").owlCarousel({
        loop: true,
        items: 1,
        margin: 15,
        nav: true,
        dots: false,
        autoplay: false,
        navText: [
            '<img src="resources/images/package/left.png" alt="">',
            '<img src="resources/images/package/right.png" alt="">'
        ]
    });

    // =========================
    // Slider 4
    // =========================
    $(".slide4").owlCarousel({
        loop: true,
        margin: 15,
        nav: true,
        dots: false,
        autoplay: false,
        navText: [
            '<img src="resources/images/package/left.png" alt="">',
            '<img src="resources/images/package/right.png" alt="">'
        ],
        responsive: {
            0: { items: 1.1 },
            381: { items: 1.1 },
            621: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });

    // =========================
    // Slider 23
    // =========================
    $(".slide23").owlCarousel({
        margin: 15,
        nav: true,
        dots: false,
        autoplay: false,
        navText: [
            '<img src="resources/images/package/left.png" alt="">',
            '<img src="resources/images/package/right.png" alt="">'
        ],
        responsive: {
            0: { items: 2 },
            381: { items: 2 },
            621: { items: 2 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 3 }
        }
    });

});

// =========================
// Navigation Toggle
// =========================
$(".nav-folderized h4").on("click", function () {
    $(this).parent(".nav").toggleClass("open");

    $("html, body").animate({
        scrollTop: $(this).offset().top - 170
    }, 500);
});

// =========================
// Search Popup
// =========================
$(document).ready(function () {

    $("#srch-form").on("click", function () {
        $("#serch-form-list").show();
        $(this).addClass("sharpd");
    });

    $(".onr-slad").on("click", function () {
        $("#serch-form-list").hide();
        $("#srch-form").removeClass("sharpd");
    });

    $(".mof-swrh").on("click", function () {
        $(".ugr").show();
        $(".mof-swrh").hide();
        $("body").addClass("ieti5");
    });

    $(".ihrf").on("click", function () {
        $(".ugr").hide();
        $(".mof-swrh").show();
        $("body").removeClass("ieti5");
    });

});

// =========================
// Datepicker (Safe)
// =========================
$(document).ready(function () {

    if ($.fn.datepicker) {

        if ($("#datepicker").length) {
            $("#datepicker").datepicker({
                dateFormat: "dd-mm-yy"
            });
        }

        if ($("#datepicker1").length) {
            $("#datepicker1").datepicker({
                dateFormat: "mm"
            });
        }

    }

});

// =========================
// Sticky Header
// =========================
window.addEventListener("scroll", function () {

    const header = document.querySelector(".main-header");

    if (header) {

        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    }

});

// =========================
// Side Menu (Safe)
// =========================
const menu = document.getElementById("sideMenu");
const overlay = document.getElementById("menuOverlay");
const openBtn = document.querySelector(".menu-toggle");
const closeBtn = document.getElementById("menuClose");

function closeMenu() {

    if (menu) menu.classList.remove("active");
    if (overlay) overlay.classList.remove("active");

    document.body.style.overflow = "";

}

if (openBtn && menu && overlay) {

    openBtn.addEventListener("click", function () {

        menu.classList.add("active");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";

    });

}

if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
}

if (overlay) {
    overlay.addEventListener("click", closeMenu);
}

// =========================
// Accordion
// =========================
document.querySelectorAll(".accordion-btn").forEach(function (btn) {

    btn.addEventListener("click", function () {

        this.classList.toggle("active");

        if (this.nextElementSibling) {
            this.nextElementSibling.classList.toggle("show");
        }

    });

});

// =========================
// Trending Owl Carousel
// =========================

$(".slideTrending").owlCarousel({

    loop:true,

    margin:20,

    items:1,

    autoplay:true,

    autoplayTimeout:4000,

    autoplayHoverPause:true,

    smartSpeed:800,

    nav:false,

    dots:false,

    mouseDrag:true,

    touchDrag:true

});

// =========================
// Explore Far Away Slider
// =========================


$(".farawaySlider").owlCarousel({

    loop: true,
    margin: 20,
    autoplay: false,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
    smartSpeed: 800,
    nav: true,

    navText: [
        '<i class="fa fa-chevron-left"></i>',
        '<i class="fa fa-chevron-right"></i>'
    ],

    dots: false,

    responsive: {
        0: {
            items: 1.2
        },
        576: {
            items: 2
        },
        768: {
            items: 2.5
        },
        992: {
            items: 3
        },
        1200: {
            items: 4
        }
    }

});


// =========================
// Domestic Slider
// =========================

$(".domesticSlider").owlCarousel({

    loop: true,
    margin: 20,
    autoplay: false,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
    smartSpeed: 800,
    nav: true,
    navText: [
    '<i class="fa fa-chevron-left"></i>',
    '<i class="fa fa-chevron-right"></i>'
],
    dots: false,

    responsive: {
        0: {
            items: 1.2
        },
        576: {
            items: 2
        },
        768: {
            items: 2
        },
        992: {
            items: 3
        },
        1200: {
            items: 4
        }
    }

});

 const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });

  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  burgerBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
  mobileCloseBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));

  // Trending trips carousel
  const trendSlides = document.querySelectorAll('.trend-slide');
  let trendIndex = 0;
  function showTrendSlide(i){
    trendSlides.forEach(s => s.classList.remove('active'));
    trendIndex = (i + trendSlides.length) % trendSlides.length;
    trendSlides[trendIndex].classList.add('active');
  }
  const trendPrev = document.getElementById('trendPrev');
const trendNext = document.getElementById('trendNext');

if(trendPrev){
    trendPrev.addEventListener('click', () => {
        showTrendSlide(trendIndex - 1);
    });
}

if(trendNext){
    trendNext.addEventListener('click', () => {
        showTrendSlide(trendIndex + 1);
    });
}

function showTrendSlide(i){

    if(trendSlides.length === 0) return;

    trendSlides.forEach(s => s.classList.remove('active'));

    trendIndex = (i + trendSlides.length) % trendSlides.length;

    trendSlides[trendIndex].classList.add('active');
}

  // Generic scroll-carousels (Popular Domestic Destinations, Explore Far Away)
  document.querySelectorAll('.carousel-arrow[data-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.target);
      if (!track) return;
      const card = track.querySelector(':scope > *');
      const step = card ? (card.getBoundingClientRect().width + 20) : track.clientWidth * 0.8;
      const isPrev = btn.classList.contains('prev') || btn.dataset.dir === 'prev';
      track.scrollBy({ left: isPrev ? -step : step, behavior: 'smooth' });
    });
  });

  // Packages by Duration tabs (visual toggle)
  document.querySelectorAll('.duration-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.duration-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });





// ===========================
// GYT QUOTE POPUP - JAVASCRIPT
// ===========================

$(document).ready(function() {

    // ===== Open Popup =====
    $("#quoteBtn").on("click", function(e) {
        e.preventDefault();
        $("#quotePopup").addClass("active");
        $("body").css("overflow", "hidden");
        
        // Animation effect
        setTimeout(function() {
            $(".gyt-quote-box").css("transform", "scale(1)");
        }, 10);
    });

    // ===== Close Popup =====
    function closePopup() {
        $("#quotePopup").removeClass("active");
        $("body").css("overflow", "auto");
        $("#quoteForm")[0].reset(); // Reset form on close
    }

    $("#popupClose, .gyt-quote-overlay").on("click", function() {
        closePopup();
    });

    // ===== ESC Key to Close =====
    $(document).on("keydown", function(e) {
        if (e.key === "Escape" && $("#quotePopup").hasClass("active")) {
            closePopup();
        }
    });

    // ===== Request Callback Button =====
    $(".gyt-callback-btn").on("click", function() {
        // Scroll to form or show alert
        $('html, body').animate({
            scrollTop: $(".gyt-quote-right").offset().top - 100
        }, 500);
        
        // Highlight phone field
        $("#phoneInput").focus();
        $("#phoneInput").css("border-color", "#FF6B6B");
        setTimeout(function() {
            $("#phoneInput").css("border-color", "#e0e0e0");
        }, 2000);
    });

    // ===== Form Validation & Submission =====
    $("#quoteForm").on("submit", function(e) {
        e.preventDefault();
        
        // Get form values
        var formData = {
            fullName: $("[name='fullName']").val().trim(),
            phone: $("[name='phone']").val().trim(),
            countryCode: $("[name='countryCode']").val(),
            email: $("[name='email']").val().trim(),
            destination: $("[name='destination']").val(),
            departure: $("[name='departure']").val(),
            travelDate: $("[name='travelDate']").val(),
            travelers: $("[name='travelers']").val(),
            message: $("[name='message']").val().trim()
        };
        
        // Validate form
        var isValid = true;
        var errorMessage = "";
        
        // Full Name validation
        if (formData.fullName.length < 3) {
            isValid = false;
            errorMessage = "Please enter valid full name (minimum 3 characters)";
            showFieldError("fullName", errorMessage);
        } else {
            removeFieldError("fullName");
        }
        
        // Phone validation
        var phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(formData.phone)) {
            isValid = false;
            errorMessage = "Please enter valid 10-digit phone number";
            showFieldError("phone", errorMessage);
        } else {
            removeFieldError("phone");
        }
        
        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            isValid = false;
            errorMessage = "Please enter valid email address";
            showFieldError("email", errorMessage);
        } else {
            removeFieldError("email");
        }
        
        // Destination validation
        if (!formData.destination) {
            isValid = false;
            errorMessage = "Please select destination";
            showFieldError("destination", errorMessage);
        } else {
            removeFieldError("destination");
        }
        
        // Travel date validation
        if (!formData.travelDate) {
            isValid = false;
            errorMessage = "Please select travel date";
            showFieldError("travelDate", errorMessage);
        } else {
            // Check if date is not in past
            var selectedDate = new Date(formData.travelDate);
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                errorMessage = "Travel date cannot be in the past";
                showFieldError("travelDate", errorMessage);
            } else {
                removeFieldError("travelDate");
            }
        }
        
        // Travelers validation
        if (!formData.travelers || formData.travelers < 1) {
            isValid = false;
            errorMessage = "Please enter number of travelers";
            showFieldError("travelers", errorMessage);
        } else {
            removeFieldError("travelers");
        }
        
        if (isValid) {
            // Show loading state
            var $submitBtn = $("#quoteForm .gyt-submit-btn");
            var originalText = $submitBtn.html();
            $submitBtn.html('<svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" stroke-dasharray="60 40" opacity="0.3"/><path d="M12 2a10 10 0 0 1 10 10" stroke="white" stroke-width="2" stroke-linecap="round"/></svg> Submitting...');
            $submitBtn.prop("disabled", true);
            
            // Simulate form submission (Replace with actual AJAX call)
            setTimeout(function() {
                // Success
                showSuccessMessage();
                $submitBtn.html(originalText);
                $submitBtn.prop("disabled", false);
                
                // Log form data (Remove in production)
                console.log("Form Data:", formData);
                console.log("Full Phone:", formData.countryCode + formData.phone);
                
                // Here you would normally send data to server
                // $.ajax({
                //     url: 'your-api-endpoint.php',
                //     method: 'POST',
                //     data: formData,
                //     success: function(response) {
                //         showSuccessMessage();
                //     },
                //     error: function(xhr) {
                //         showErrorMessage("Something went wrong. Please try again.");
                //     }
                // });
                
            }, 2000);
        }
    });

    // ===== Helper Functions =====
    
    function showFieldError(fieldName, message) {
        var $field = $("[name='" + fieldName + "']");
        $field.css("border-color", "#FF6B6B");
        
        // Remove existing error message
        $field.siblings(".field-error").remove();
        
        // Add error message
        var $errorMsg = $('<span class="field-error" style="color: #FF6B6B; font-size: 12px; margin-top: 4px;">' + message + '</span>');
        $field.parent().append($errorMsg);
        
        // Shake animation
        $field.parent().addClass("shake");
        setTimeout(function() {
            $field.parent().removeClass("shake");
        }, 500);
    }
    
    function removeFieldError(fieldName) {
        var $field = $("[name='" + fieldName + "']");
        $field.css("border-color", "#e0e0e0");
        $field.siblings(".field-error").remove();
    }
    
    function showSuccessMessage() {
        // Create success popup
        var successHTML = `
            <div class="gyt-success-popup" style="position: fixed; inset: 0; display: flex; justify-content: center; align-items: center; z-index: 9999999; background: rgba(0,0,0,0.7);">
                <div class="gyt-success-box" style="background: white; padding: 40px; border-radius: 20px; text-align: center; max-width: 400px; width: 90%; animation: slideIn 0.4s ease;">
                    <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                            <path d="M20 6L9 17l-5-5" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <h3 style="color: #071F52; font-size: 24px; margin-bottom: 10px;">Thank You!</h3>
                    <p style="color: #666; font-size: 16px; margin-bottom: 25px;">Your quote request has been submitted successfully. We'll contact you soon!</p>
                    <button class="gyt-success-close" style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; border: none; padding: 14px 40px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer;">Close</button>
                </div>
            </div>
        `;
        
        $("body").append(successHTML);
        
        // Close popup and quote popup
        $(".gyt-success-close, .gyt-success-popup").on("click", function(e) {
            if ($(e.target).hasClass("gyt-success-popup") || $(e.target).hasClass("gyt-success-close")) {
                $(".gyt-success-popup").remove();
                closePopup();
            }
        });
    }
    
    function showErrorMessage(message) {
        alert(message); // You can customize this with a better popup
    }

    // ===== Real-time Validation =====
    
    // Phone number - only numbers
    $("[name='phone']").on("input", function() {
        this.value = this.value.replace(/[^0-9]/g, '');
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
        removeFieldError("phone");
    });
    
    // Email validation on blur
    $("[name='email']").on("blur", function() {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (this.value && !emailRegex.test(this.value)) {
            showFieldError("email", "Please enter valid email address");
        } else {
            removeFieldError("email");
        }
    });
    
    // Travelers - only positive numbers
    $("[name='travelers']").on("input", function() {
        if (this.value < 1) {
            this.value = 1;
        }
        removeFieldError("travelers");
    });
    
    // Remove errors on focus
    $(".gyt-input").on("focus", function() {
        var fieldName = $(this).attr("name");
        if (fieldName) {
            removeFieldError(fieldName);
        }
    });

    // ===== Date Picker Configuration =====
    
    // Set minimum date to today
    var today = new Date().toISOString().split('T')[0];
    $("[name='travelDate']").attr("min", today);
    
    // Format date display
    $("[name='travelDate']").on("change", function() {
        var date = new Date(this.value);
        var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        console.log("Selected date:", date.toLocaleDateString('en-US', options));
    });

    // ===== Smooth Scroll for Long Forms =====
    
    $(".gyt-quote-right").on("scroll", function() {
        // Add shadow when scrolling
        if ($(this).scrollTop() > 10) {
            $(".gyt-quote-box").addClass("scrolled");
        } else {
            $(".gyt-quote-box").removeClass("scrolled");
        }
    });

    // ===== Auto-resize Textarea =====
    
    $(".gyt-textarea").on("input", function() {
        this.style.height = "auto";
        this.style.height = (this.scrollHeight) + "px";
    });

    // ===== Character Counter for Message =====
    
    $(".gyt-textarea").on("input", function() {
        var maxLength = 500;
        var currentLength = $(this).val().length;
        var remaining = maxLength - currentLength;
        
        // Remove existing counter
        $(this).siblings(".char-counter").remove();
        
        if (currentLength > 0) {
            var counterClass = remaining < 50 ? "color: #FF6B6B;" : "color: #999;";
            var counter = $('<span class="char-counter" style="' + counterClass + ' font-size: 12px; margin-top: 4px; display: block;">' + remaining + ' characters remaining</span>');
            $(this).parent().append(counter);
        }
        
        if (currentLength > maxLength) {
            $(this).val($(this).val().substring(0, maxLength));
        }
    });

    // ===== Country Code Change Handler =====
    
    $("[name='countryCode']").on("change", function() {
        console.log("Selected country code:", $(this).val());
        // You can add country-specific validation here
    });

    // ===== Form Reset on Close =====
    
    $("#popupClose").on("click", function() {
        setTimeout(function() {
            $("#quoteForm")[0].reset();
            $(".field-error").remove();
            $(".gyt-input").css("border-color", "#e0e0e0");
            $(".char-counter").remove();
        }, 300);
    });

});

// ===== Add CSS for Animations =====
var animationStyles = `
    <style>
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(30px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
        
        .shake {
            animation: shake 0.5s ease;
        }
        
        .gyt-quote-box.scrolled {
            box-shadow: 0 30px 70px rgba(0,0,0,0.3);
        }
        
        .gyt-input:focus {
            transform: translateY(-2px);
            transition: all 0.3s ease;
        }
        
        /* Loading spinner animation */
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        .animate-spin {
            animation: spin 1s linear infinite;
        }
    </style>
`;

$("head").append(animationStyles);