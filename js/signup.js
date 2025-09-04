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


$(function () {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
  $("#emailError").hide();
  let email_no_error = true;
  $("#email").keyup(email_check);

  function email_check() {
    let data = $("#email").val();
    console.log("email:", data);
    if (data.length < 1) {
      $("#emailError").show();
      $("#emailError").html("**required field");
      email_no_error = false;
    }
    else if (!emailRegex.test(data)) {
      $("#emailError").html("**email must be 10 character");
      email_no_error = false;
    }
    else {
      $("#emailError").hide();
      email_no_error = true;
    }

  }
});