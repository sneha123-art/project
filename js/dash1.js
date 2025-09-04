$(document).ready(function () {
    let expanded = false;

    $('.view').click(function () {
        if (!expanded) {
            $('.hidden-video').slideDown();
            $(this).html('view less');
            expanded = true;
        } else {
            $('.hidden-video').slideUp();
            $(this).html('view all <i class="fa-solid fa-arrow-right"></i>');
            expanded = false;
        }
    });

    $('.view-click').click(function () {
        if (!expanded) {
            $('.hidden-avatar').slideDown();
            $(this).html('view less');
            expanded = true;
        } else {
            $('.hidden-avatar').slideUp();
            $(this).html('view all <i class="fa-solid fa-arrow-right"></i>');
            expanded = false;
        }
    });

    $(".done").click(function () {
        $(".done-content").fadeIn();
    });

    $(".done-content .close").click(function () {
        $(".done-content").fadeOut();
    });

    $(".upgrade").click(function () {
        $(".pricing-content").fadeIn();
    });
    $(".pricing-content .close").click(function () {
        $(".pricing-content").fadeOut();
    });
});