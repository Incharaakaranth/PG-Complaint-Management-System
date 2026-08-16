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

    // 1. Create a container for the new complaint
    const card = document.createElement("div");
    card.classList.add("complaint");

    // 2. Insert complaint content and a delete button
    card.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Room:</strong> ${room}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p><strong>Description:</strong> ${description}</p>
        <button type="button" class="delete-btn" style="background-color: #e53e3e; margin-top: 10px;">Delete</button>
    `;

    // 3. Add delete functionality to the button
    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function() {
        card.remove();
    });

    // 4. Append card to the complaint list container
    complaintList.appendChild(card);

    document.querySelector("#message").textContent = "Complaint submitted successfully!";

    setTimeout(function() {
        document.querySelector("#message").textContent = "";
    }, 5000);

    form.reset();
});