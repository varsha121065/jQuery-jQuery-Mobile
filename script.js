$(document).ready(function () {

    $("#loginBtn").click(function () {

        var username = $("#username").val();
        var password = $("#password").val();

        if (username == "" || password == "") {
            $("#warningPopup").popup("open");
        }
        else {
            $.mobile.changePage("#page2");
        }

    });

});