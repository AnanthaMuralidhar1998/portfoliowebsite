function show() {
    var DataForm = document.getElementById("DataForm");
    DataForm.style.display = "block";
}

window.onload = function() {
    const storedData = JSON.parse(sessionStorage.getItem('formData'));
    if (storedData) {
        const tableBody = document.getElementById("tableBody");
        storedData.forEach(data => {
            let newRow = tableBody.insertRow();
            newRow.insertCell(0).textContent = data.name1;
            newRow.insertCell(1).textContent = data.coursename;
            newRow.insertCell(2).textContent = data.startDate;
            newRow.insertCell(3).textContent = data.endDate;
        });
    }
};

form.addEventListener('click', (e) => {
    e.preventDefault();
    validData();
});

const setError = (element, message) => {
    const parent = element.parentElement;
    const error1 = parent.querySelector('.error');
    error1.innerHTML = message;
};

const setSuccess = (element) => {
    const parent = element.parentElement;
    const error1 = parent.querySelector('.error');
    error1.innerHTML = "";
};

function validData() {
    const name1 = document.getElementById("name1");
    const coursename = document.getElementById("coursename");
    const startDate = document.getElementById("startDate");
    const endDate = document.getElementById("endDate");

    let isValid = true;

    if (name1.value == "") {
        setError(name1, "enter the data inside the inputbox");
        isValid = false;
    } else {
        setSuccess(name1);
    }

    if (coursename.value == "") {
        setError(coursename, "enter the course name inside the inputbox");
        isValid = false;
    } else {
        setSuccess(coursename);
    }

    if (startDate.value == "") {
        setError(startDate, "select the start date here");
        isValid = false;
    } else {
        setSuccess(startDate);
    }

    if (endDate.value == "") {
        setError(endDate, "enter end date here");
        isValid = false;
    } else {
        setSuccess(endDate);
    }

    if (isValid) {
        let tableBody = document.getElementById("tableBody");
        let newRow = tableBody.insertRow();

        newRow.insertCell(0).textContent = name1.value;
        newRow.insertCell(1).textContent = coursename.value;
        newRow.insertCell(2).textContent = startDate.value;
        newRow.insertCell(3).textContent = endDate.value;

        storeDataInSessionStorage(name1.value, coursename.value, startDate.value, endDate.value);

        name1.value = "";
        coursename.value = "";
        startDate.value = "";
        endDate.value = "";
    } else {
        alert("Please fill all fields correctly!");
    }
}

function storeDataInSessionStorage(name1, coursename, startDate, endDate) {
    const existingData = JSON.parse(sessionStorage.getItem('formData')) || [];

    existingData.push({ name1, coursename, startDate, endDate });

    sessionStorage.setItem('formData', JSON.stringify(existingData));
}