$(document).click(function () {
    $(".accordian-header").click(function () {
        $('.accordion-body').slideUp();
        $(this).next(".accordian-body").slideDown();
        $(".accordian-body").not($(this).next()).slideUp();
    });

});

$(document).ready(function () {
    // Initially hide the login box
    $(".login").hide();

    // Show login box on clicking "Sign Up"
    $("#sign").click(function (e) {
        e.preventDefault();
        $(".login").fadeIn();
    });

    // Hide login box on clicking the close icon
    $(".close").click(function () {
        $(".login").fadeOut();
    });
});





