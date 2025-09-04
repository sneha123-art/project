$(document).ready(function () {
    let expanded = false;

    $('.view').click(function () {
        if (!expanded) {
            $('.hidden-gif').slideDown();
            $(this).html('view less');
            expanded = true;
        } else {
            $('.hidden-gif').slideUp();
            $(this).html('view all <i class="fa-solid fa-arrow-right"></i>');
            expanded = false;
        }
    });

    $('.view-click').click(function () {
        if (!expanded) {
            $('.hidden-bg').slideDown();
            $(this).html('view less');
            expanded = true;
        } else {
            $('.hidden-bg').slideUp();
            $(this).html('view all <i class="fa-solid fa-arrow-right"></i>');
            expanded = false;
        }
    });
    // Show the modal
    $(".upgrade").click(function () {
        $(".pricing-content").fadeIn();
    });

    // Hide the modal when clicking close (×)
    $(".pricing-content .close").click(function () {
        $(".pricing-content").fadeOut();
    });

    $(".done").click(function () {
        $(".done-content").fadeIn();
    });
    $(".done-content .close").click(function () {
        $(".done-content").fadeOut();
    });




});