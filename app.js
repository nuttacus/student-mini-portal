let profileImageUrl = null;

function displayProfile() {
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const status = document.getElementById("active-status").value.trim().toLowerCase();
    const profileOutput = document.getElementById("profile-output");
    const imageFile = document.getElementById("upload-img").files[0];

    if (name === "" || course === "" || status === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (status !== "true" && status !== "false") {
        alert('Active status must be "true" or "false".');
        return;
    }

    if (profileImageUrl !== null) {
        URL.revokeObjectURL(profileImageUrl);
        profileImageUrl = null;
    }

    profileOutput.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "Profile Card";
    profileOutput.appendChild(heading);

    if (imageFile) {
        profileImageUrl = URL.createObjectURL(imageFile);
        const image = document.createElement("img");
        image.src = profileImageUrl;
        image.alt = `${name}'s profile`;
        profileOutput.appendChild(image);
    }

    const nameLine = document.createElement("p");
    nameLine.textContent = `Name: ${name}`;
    profileOutput.appendChild(nameLine);

    const courseLine = document.createElement("p");
    courseLine.textContent = `Course: ${course}`;
    profileOutput.appendChild(courseLine);

    const statusLine = document.createElement("p");
    statusLine.textContent = `Status: ${status === "true" ? "Active" : "Inactive"}`;
    profileOutput.appendChild(statusLine);

    console.log(`Profile - Name: ${name}, Course: ${course}`);
}

function calculateAverage() {
    const marksInput = document.getElementById("marks").value.trim();
    const output = document.getElementById("marks-output");
    const markInputs = marksInput === "" ? [] : marksInput.split(",").map(mark => mark.trim());

    if (markInputs.length < 3 || markInputs.length > 5 ||
        markInputs.some(mark => mark === "" || !Number.isFinite(Number(mark)))) {
        output.textContent = "Enter 3–5 valid numeric marks, separated by commas.";
        return;
    }

    const marksArray = markInputs.map(Number);
    const total = marksArray.reduce((sum, mark) => sum + mark, 0);
    const average = total / marksArray.length;
    const result = average >= 50 ? "Pass" : "Fail";
    output.innerHTML = `<h3>Marks Average</h3>
                        <p>Average Marks: ${average.toFixed(2)}</p>
                        <p>Status: ${result}</p>`;
    console.log(`Marks: ${marksArray}, Average: ${average.toFixed(2)}`);
    console.log(`Status: ${result}`);
}

function calculateBudget() {
    const incomeInput = document.getElementById("income").value.trim();
    const expensesInput = document.getElementById("expenses").value.trim();
    const output = document.getElementById("budget-output");
    const income = Number(incomeInput);
    const expenses = Number(expensesInput);

    if (incomeInput === "" || expensesInput === "" ||
        !Number.isFinite(income) || !Number.isFinite(expenses)) {
        output.textContent = "Enter valid numeric values for income and expenses.";
        return;
    }

    const savings = income - expenses;
    let warning = "";
    if (savings < 0) {
        warning = "<p>Warning: Your expenses exceed your income.</p>";
    } else if (income > 0 && savings < income * 0.1) {
        warning = "<p>Warning: Your savings are low (less than 10% of your income).</p>";
    }

    output.innerHTML = `<h3>Budget Calculator</h3>
                        <p>Savings: $${savings.toFixed(2)}</p>${warning}`;
    console.log(`Income: $${income}, Expenses: $${expenses}, Savings: $${savings.toFixed(2)}`);
}

function convertTemperature() {
    const celsiusInput = document.getElementById("celsius").value.trim();
    const output = document.getElementById("temperature-output");
    const celsius = Number(celsiusInput);

    if (celsiusInput === "" || !Number.isFinite(celsius)) {
        output.textContent = "Enter a valid numeric temperature.";
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    output.innerHTML = `<h3>Temperature Converter</h3>
                        <p>${celsius}°C = ${fahrenheit.toFixed(2)}°F</p>`;
    console.log(`Celsius: ${celsius}, Fahrenheit: ${fahrenheit.toFixed(2)}`);
}

function convertBoolean() {
    const boolString = document.getElementById("boolean-string").value.trim().toLowerCase();
    const output = document.getElementById("boolean-output");

    if (boolString !== "true" && boolString !== "false") {
        output.textContent = 'Enter either "true" or "false".';
        return;
    }

    const boolValue = boolString === "true";
    output.innerHTML = `<h3>Boolean Converter</h3>
                        <p>String "${boolString}" = Boolean ${boolValue}</p>`;
    console.log(`String: "${boolString}", Boolean: ${boolValue}`);
}