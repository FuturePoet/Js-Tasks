//---------------------------student --------------------------------

var addBtn = document.getElementById("addStudentBtn");
var studentTableBody = document.querySelector("#studentTable tbody");
var nameError = document.getElementById("nameError");
var ageError = document.getElementById("ageError");
var studentId = 1; 

addBtn.onclick = function() {
    var nameInput = document.getElementById("Name").value.trim();
    var ageInput = document.getElementById("Age").value.trim();

    // Reset errors
    nameError.style.display = "none";
    ageError.style.display = "none";
    var hasError = false;

    //-----------------------Validation-----------------------------
    //--------------------------------------name error handling------------------------------------------

    if (nameInput === "") {
        nameError.textContent = "Please enter a name";
        nameError.style.display = "block";
        nameError.style.color = "red";
        hasError = true;
    } else if (nameInput.length < 3 || !isNaN(nameInput)) {
        nameError.textContent = "Name should be at least 3 characters long and not a number";
        nameError.style.display = "block";
        nameError.style.color = "red";
        hasError = true;
    }
//--------------------------------------age error handling------------------------------------------
    if (ageInput === "") {
        ageError.textContent = "Please enter age";
        ageError.style.display = "block";
        ageError.style.color = "red";
        hasError = true;
    } else if (isNaN(ageInput) || ageInput <= 0) {
        ageError.textContent = "Please enter valid age";
        ageError.style.display = "block";
        ageError.style.color = "red";
        hasError = true;
    } else if (ageInput > 18) {
        ageError.textContent = "Age should be less than or equal to 18";
        ageError.style.display = "block";
        ageError.style.color = "red";
        hasError = true;
    }

    if (hasError) return;

    //--------------student addition-----------------------------
    while (studentId <= 1){
    var firstRow = document.createElement("tr");
    firstRow.innerHTML = `
        <td>ID</td>
        <td>Name</td>
        <td>Age</td>
        <td>Actions</td>
    `;
    studentTableBody.appendChild(firstRow);
    break;
    }
    var newRow = document.createElement("tr");
    newRow.innerHTML = `
        <th>${studentId}</th>
        <th>${nameInput}</th>
        <th>${ageInput}</th>
        <th><button class="deleteBtn">Delete</button></td>
    `;
    studentTableBody.appendChild(newRow);

    newRow.querySelector(".deleteBtn").onclick = function() {

        studentTableBody.removeChild(newRow);
    };

    studentId++;

    document.getElementById("Name").value = "";
    document.getElementById("Age").value = "";
};
///----------------------------------
var darkMode=document.getElementById("darkModeBtn");
darkMode.onclick=function(){
    document.body.classList.toggle("darkModeBtn");
}