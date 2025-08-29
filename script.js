// Get form and fields
const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const messageInput = document.getElementById("message");
const agreeCheckbox = document.getElementById("agree");

// Show slider value
const ageValue = document.getElementById("ageValue");
ageInput.addEventListener("input", () => {
  ageValue.textContent = ageInput.value;
});

// Validation function
function showError(input, message) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");
  small.innerText = message;
  small.style.visibility = "visible";
  input.style.borderColor = "red";
}

function showSuccess(input) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");
  small.style.visibility = "hidden";
  input.style.borderColor = "#bbb";
}

// Email validation
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}

// Form Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  // Validate Name
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    showSuccess(nameInput);
  }

  // Validate Email
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email");
    isValid = false;
  } else {
    showSuccess(emailInput);
  }

  // Validate Age
  if (ageInput.value < 10 || ageInput.value > 80) {
    showError(ageInput, "Age must be between 10 and 80");
    isValid = false;
  } else {
    showSuccess(ageInput);
  }

  // Validate Course (radio button)
  const courseSelected = document.querySelector(
    'input[name="course"]:checked'
  );
  if (!courseSelected) {
    alert("Please select a course.");
    isValid = false;
  }

  // Validate Message
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message is required");
    isValid = false;
  } else {
    showSuccess(messageInput);
  }

  // Validate Terms
  if (!agreeCheckbox.checked) {
    alert("You must agree to the terms and conditions.");
    isValid = false;
  }

  // Final Success Popup
  if (isValid) {
    alert("Your message is successfully sent!");
    form.reset();
    ageValue.textContent = 18; // reset age display
  }
});
