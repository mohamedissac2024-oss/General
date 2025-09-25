function getGrade() {
  let marks = parseInt(prompt("Enter student marks (0-100):"));
  
  if (isNaN(marks) || marks < 0 || marks > 100) {
    alert("Please enter a valid number between 0 and 100.");
    return;
  }

  let grade;
  if (marks > 79) {
    grade = 'A';
  } else if (marks >= 60) {
    grade = 'B';
  } else if (marks >= 50) {
    grade = 'C';
  } else if (marks >= 40) {
    grade = 'D';
  } else {
    grade = 'E';
  }

  alert(`Grade: ${grade}`);
}


function checkSpeed() {
  let speed = parseInt(prompt("Enter the speed of the car (km/h):"));
  
  if (isNaN(speed) || speed < 0) {
    alert("Please enter a valid positive number.");
    return;
  }

  const speedLimit = 70;
  const demeritThreshold = 12;
  const demeritPoints = Math.floor((speed - speedLimit) / 5);

  if (speed < speedLimit) {
    alert("Ok");
  } else if (demeritPoints <= demeritThreshold) {
    alert(`Points: ${demeritPoints}`);
  } else {
    alert("License suspended");
  }
}

/**
 * Calculate statutory deductions for Kenya based on gross monthly salary.
 * @param {number} grossSalary - The employee's gross monthly salary in Ksh.
 * @returns {object} - An object containing the calculated deductions.
 */
function calculateDeductions(grossSalary) {
  // PAYE Calculation
  const payeBands = [
    { limit: 24000, rate: 0.10 },
    { limit: 32333, rate: 0.25 },
    { limit: 500000, rate: 0.30 },
    { limit: 800000, rate: 0.325 },
    { limit: Infinity, rate: 0.35 },
  ];

  let paye = 0;
  let remainingSalary = grossSalary;

  for (let i = 0; i < payeBands.length; i++) {
    const band = payeBands[i];
    const taxableAmount = Math.min(remainingSalary, band.limit) - (i > 0 ? payeBands[i - 1].limit : 0);
    if (taxableAmount > 0) {
      paye += taxableAmount * band.rate;
      remainingSalary -= taxableAmount;
    }
  }

  // SHIF Calculation
  const shifRate = 0.0275;
  const shifContribution = grossSalary * shifRate;

  // NSSF Calculation
  const tier1Limit = 8000;
  const tier2Limit = 72000;
  const nssfRate = 0.06;

  let tier1Contribution = 0;
  let tier2Contribution = 0;

  if (grossSalary <= tier1Limit) {
    tier1Contribution = grossSalary * nssfRate;
  } else if (grossSalary <= tier2Limit) {
    tier1Contribution = tier1Limit * nssfRate;
    tier2Contribution = (grossSalary - tier1Limit) * nssfRate;
  } else {
    tier1Contribution = tier1Limit * nssfRate;
    tier2Contribution = (tier2Limit - tier1Limit) * nssfRate;
  }

  const totalNssfContribution = tier1Contribution + tier2Contribution;

  // Housing Levy Calculation
  const housingLevyRate = 0.015;
  const housingLevy = grossSalary * housingLevyRate;

  // Personal Relief
  const personalRelief = 2400;

  // Total Deductions
  const totalDeductions = paye + shifContribution + totalNssfContribution + housingLevy - personalRelief;

  return {
    paye,
    shifContribution,
    totalNssfContribution,
    housingLevy,
    personalRelief,
    totalDeductions,
  };
}

// Example usage
const grossSalary = 100000; // Replace with the actual gross salary
const deductions = calculateDeductions(grossSalary);
console.log(deductions);

