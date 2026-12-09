const nameInput = document.getElementById("name-input");
const ageInput = document.getElementById("age-input");
const btn = document.getElementById("submit-btn");
const result = document.getElementById("result");

console.clear();
console.dir(nameInput);
console.dir(ageInput);

function registerUser() {
    console.groupCollapsed("Register User");
    const name = nameInput.value;
    const age = ageInput.value;
    const ageNum = Number(age);

    try {
        if (name.trim() === "") {
            throw new Error("Name is required");
        }

        if (age.trim() === "") {
            throw new Error("Age is required");
        }

        if (!Number.isInteger(ageNum) || ageNum < 13) {
            throw new Error("Invalid value for age");
        }
        result.textContent = "Registration successful";
        const user = {
            name,
            age
        }
        console.table([user]);
    } catch (error) {
        console.error(error.message);
        result.textContent = error.message;
    }
    console.groupEnd();
}

btn.addEventListener("click", registerUser);
