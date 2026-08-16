const form = document.querySelector("#myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    let name =
        document.querySelector("#name").value;

    let room =
        document.querySelector("#room").value;

    let category =
        document.querySelector("#category").value;

    let description =
        document.querySelector("#description").value;


    if (category == "" || description == "") {

        alert("Please fill all the fields");

        return;

    }


    document.querySelector("#message").textContent =
        "Complaint submitted successfully!";


    setTimeout(function() {

        document.querySelector("#message").textContent = "";

    }, 5000);


    form.reset();

});