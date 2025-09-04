$(function () {

    const otpRegex = /^\d{6}$/;


    $("#otpError").hide();
    // $(".btn-login").prop("disabled", true);
    let otp_no_error = true;


    $("#otp").keyup(otp_check);
    function otp_check() {
        let data = $("#otp").val();
        console.log("otp:", data);
        if (data.length < 1) {
            $("#otpError").show();
            $("#otpError").html("***Required field");
            $(".btn-login").prop("disabled", false);
            otp_no_error = false;
        }
        else if (!otpRegex.test(data)) {
            $("#otpError").show();
            $("#otpError").html("**Please enter a valid 6-digit OTP");
            $(".btn-login").prop("disabled", true);
            otp_no_error = false;
        }
        else {
            $("#otpError").hide();
            otp_no_error = true;
        }
    }

    $(".close").click(function () {
        $(".login-content").hide();         // Hide the modal
        $(".login").show();    // Show previous section
    });



})