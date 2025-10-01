const input = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const resultsDiv = document.getElementById("results-div");

const isValidUSNumber = (number) => {
  const validRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;
  return validRegex.test(number);
};

checkBtn.addEventListener('click', () => {
  const value = input.value.trim();

  if (!value) {
    alert('⚠️ Please provide a phone number');
    return;
  }

  if (isValidUSNumber(value)) {
    resultsDiv.textContent = `✅ Valid US number: ${value}`;
    resultsDiv.style.color = "green";
  } else {
    resultsDiv.textContent = `❌ Invalid US number: ${value}`;
    resultsDiv.style.color = "red";
  }
});

clearBtn.addEventListener('click', () => {
  resultsDiv.textContent = '';
  input.value = '';
  resultsDiv.style.color = "#333";
});
