// script.js
let currentStep = 1;
const totalSteps = 3;

function showStep(step) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');
    updateProgress();
}

function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
}

function validateStep(step) {
    const inputs = document.querySelectorAll(`#step${step} input[required]`);
    for (let input of inputs) {
        if (!input.value.trim()) {
            alert('Please fill in all required fields.');
            return false;
        }
    }
    return true;
}

function nextStep(step) {
    if (validateStep(step)) {
        if (step === 2) {
            generateSummary();
        }
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep(step) {
    currentStep--;
    showStep(currentStep);
}

function generateSummary() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const summary = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>City:</strong> ${city}</p>
    `;
    document.getElementById('summary').innerHTML = summary;
}

function submitForm() {
    alert('Form submitted successfully!');
    // Here you can add actual form submission logic, e.g., sending data to a server
}

showStep(currentStep);