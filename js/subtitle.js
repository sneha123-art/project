$(document).ready(function () {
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