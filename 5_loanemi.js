function calculateEMI() {
  // Get input values
  const loanAmount = parseFloat(document.getElementById('loanAmount').value);
  const annualInterest = parseFloat(document.getElementById('interestRate').value);
  const years = parseFloat(document.getElementById('years').value);
  
  if (isNaN(loanAmount) || isNaN(annualInterest) || isNaN(years) || loanAmount <= 0 || annualInterest < 0 || years <= 0) {
    document.getElementById('result').innerHTML = "Please enter valid input values.";
    return;
  }

  const monthlyInterest = annualInterest / 12 / 100; // monthly interest rate
  const totalMonths = years * 12;

  // EMI formula: E = P * r * (1+r)^n / ((1+r)^n - 1)
  const emi = loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, totalMonths) / (Math.pow(1 + monthlyInterest, totalMonths) - 1);
  
  const totalPayable = emi * totalMonths;
  
  document.getElementById('result').innerHTML = `
    Monthly EMI: ₹${emi.toFixed(2)} <br>
    Total Payable Amount: ₹${totalPayable.toFixed(2)}
  `;
}