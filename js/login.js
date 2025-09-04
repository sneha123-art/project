$(document).ready(function () {
    function validateEmail(email) {
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return pattern.test(email);
    }

    $('input[type="email"]').on("input", function () {
      const email = $(this).val();
      if (validateEmail(email)) {
        $('.btn-ctn').prop("disabled", false).css("opacity", 1);
      } else {
        $('.btn-ctn').prop("disabled", true).css("opacity", 0.5);
      }
    });
    $(".close").click(function () {
      $(".login-content").hide();         // Hide the modal
      $(".login").show();    // Show previous section
    });
  });

