let employees = [];
let id = 1;

function addEmployee() {

    let name = document.getElementById("name").value;
    let profession = document.getElementById("profession").value;
    let age = document.getElementById("age").value;
    let message = document.getElementById("message");

    if (name === "" || profession === "" || age === "") {
        message.style.color = "red";
        message.innerText = "Error : Please Make sure All the fields are filled before adding in an employee !";
        return;
    }

    let employee = {
        id: id++,
        name: name,
        profession: profession,
        age: age
    };

    employees.push(employee);

    message.style.color = "green";
    message.innerText = "Success : Employee Added!";

    document.getElementById("name").value = "";
    document.getElementById("profession").value = "";
    document.getElementById("age").value = "";

    displayEmployees();
}

function displayEmployees() {

    let list = document.getElementById("employeeList");
    list.innerHTML = "";

    if (employees.length === 0) {
        list.innerHTML = "<p>You have 0 Employees.</p>";
        return;
    }

    employees.map((emp, index) => {

        let div = document.createElement("div");
        div.className = "employee";

        div.innerHTML = `
<div class="employee-box">
<span>${index + 1}. Name : ${emp.name}</span>
<span>Profession : ${emp.profession}</span>
<span>Age : ${emp.age}</span>
</div>

<button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete User</button>
`;

        list.appendChild(div);

    });
}

function deleteEmployee(empId) {

    employees = employees.filter(emp => emp.id !== empId);

    displayEmployees();
}