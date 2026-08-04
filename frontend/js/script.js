const API_URL = "http://localhost:8082/api/students";

// Run when page loads
window.onload = function () {

    if (document.getElementById("totalStudents")) {
        loadStudentsCount();
    }

    if (document.getElementById("studentBody")) {
        loadStudentsTable();
    }

    if (document.getElementById("studentForm")) {
        document.getElementById("studentForm").addEventListener("submit", addStudent);
    }

};

// ---------------- Dashboard ----------------

function loadStudentsCount() {

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            document.getElementById("totalStudents").innerText = data.length;

        });

}

// ---------------- Student Table ----------------

function loadStudentsTable() {

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            let table = document.getElementById("studentBody");

            table.innerHTML = "";

            data.forEach(student => {

                table.innerHTML += `
<tr>
    <td>${student.id}</td>
    <td>${student.name}</td>
    <td>${student.email}</td>
    <td>${student.phone}</td>

    <td>
        <button class="edit-btn"
            onclick="editStudent(${student.id})">
            ✏ Edit
        </button>
    </td>

    <td>
        <button class="delete-btn"
            onclick="deleteStudent(${student.id})">
            🗑 Delete
        </button>
    </td>

</tr>
`;

            });

        });

}

// ---------------- Add Student ----------------

function addStudent(event){

    event.preventDefault();

    const student = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value

    };

    fetch(API_URL,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(student)

    })

    .then(response=>response.json())

    .then(data=>{

        alert("Student Added Successfully!");

        window.location.href="students.html";

    });

}

// Delete Student
function deleteStudent(id){

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if(!confirmDelete){
        return;
    }

    fetch(API_URL + "/" + id,{

        method:"DELETE"

    })

    .then(()=>{

        alert("Student Deleted Successfully!");

        loadStudentsTable();

        if(document.getElementById("totalStudents")){
            loadStudentsCount();
        }

    });

}

// Open Edit Modal
function editStudent(id){

    fetch(API_URL + "/" + id)

    .then(response => response.json())

    .then(student => {

        document.getElementById("editId").value = student.id;
        document.getElementById("editName").value = student.name;
        document.getElementById("editEmail").value = student.email;
        document.getElementById("editPhone").value = student.phone;

        document.getElementById("editModal").style.display = "block";

    });

}

// Close Modal
function closeModal(){

    document.getElementById("editModal").style.display = "none";

}

// Update Student
function updateStudent() {

    const id = document.getElementById("editId").value;

    const student = {

        name: document.getElementById("editName").value,
        email: document.getElementById("editEmail").value,
        phone: document.getElementById("editPhone").value

    };

    fetch(API_URL + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    })
    .then(response => response.json())
    .then(data => {

        alert("Student Updated Successfully!");

        closeModal();

        loadStudentsTable();

        if (document.getElementById("totalStudents")) {
            loadStudentsCount();
        }

    })
    .catch(error => {
        console.error(error);
        alert("Failed to update student.");
    });

}