alert("Welcome to Saylani Forms");
window.onload = function () {
  const submitBtn = document.getElementById('submit-btn');
  const messageBox = document.getElementById('form-message');

  submitBtn.addEventListener('click', function () {
    const requiredInputs = document.querySelectorAll('input[required]');
    let allFilled = true;

    requiredInputs.forEach(function (input) {
      if (input.value.trim() === '') {
        allFilled = false;
      }
    });

    if (!allFilled) {
      messageBox.style.color = 'red';
      messageBox.innerText = '⚠️ Please fill out all required fields.';
    } else {
      messageBox.style.color = 'green';
      messageBox.innerText = '✅ Form submitted successfully!';
    }
  });
};