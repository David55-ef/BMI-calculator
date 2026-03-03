function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const result = document.getElementById("result");
  const meter = document.getElementById("meter");

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    result.innerHTML = "Please enter valid positive numbers.";
    result.style.color = "red";
    meter.style.width = "0%";
    return;
  }

  const bmi = weight / (height * height);
  let category, color, percentage;

  if (bmi < 18.5) {
    category = "Underweight";
    color = "var(--under)";
    percentage = 25;
  } else if (bmi < 25) {
    category = "Normal";
    color = "var(--normal)";
    percentage = 50;
  } else if (bmi < 30) {
    category = "Overweight";
    color = "var(--over)";
    percentage = 75;
  } else {
    category = "Obese";
    color = "var(--obese)";
    percentage = 100;
  }

  meter.style.width = percentage + "%";
  meter.style.background = color;

  result.innerHTML = `Your BMI is ${bmi.toFixed(2)} (${category})`;
  result.style.color = color;
}

function scrollToCalculator() {
  document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
}
