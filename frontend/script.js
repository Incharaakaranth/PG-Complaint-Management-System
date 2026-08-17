const form = document.querySelector("#myForm");
const complaintList = document.querySelector("#complaintList");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.querySelector("#name").value;
    let room = document.querySelector("#room").value;
    let category = document.querySelector("#category").value;
    let description = document.querySelector("#description").value;

   if (name == "" || room == "" || category == "" || description == "") { 
        alert("Please fill all the fields");
        return;
    }


    const card = document.createElement("div");
    card.classList.add("complaint");


    card.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Room:</strong> ${room}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Description:</strong> ${description}</p>
        <button type="button" class="delete-btn" >Delete</button>
    `;

  
    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function() {
        card.remove();
    });

    complaintList.appendChild(card);

    document.querySelector("#message").textContent = "Complaint submitted successfully!";

    setTimeout(function() {
        document.querySelector("#message").textContent = "";
    }, 5000);

    form.reset();
});
