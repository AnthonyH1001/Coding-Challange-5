const employees = [
    {name:"ALice", hourlyRate: 25, hoursWorked: 45},
    {name:"Bob", hourlyRate: 30, hoursWorked: 38},
    {name:"Carol", hourlyRate: 22, hoursWorked: 50},
    {name:"David", hourlyRate: 28, hoursWorked: 40},
    {name:"Emma", hourlyRate: 35, hoursWorked: 55}
];

function calculateBasePay(rate, hours) {
    const regularHours = math.min(hours, 40);
    const basePay = regularHours * rate;
    console.log(`Base Pay: ${regularHours} hours x $${rate} = $${basePay.toFixed(2)}`)
    return basePay;
}

function calculateOvertimePay(rate, hours) {
    const overtimeHours = Math.max(hours - 40, 0);
    const overtimePay = overtimeHours * rate * 1.5;
    console.log(`Overtime Pay: ${overtimeHours} hours x $${rate} x 1.5 = $${overtimePay.toFixed(2)}`);
    return overtimePay;
}

function calculateTaxes(grossPay) {
    const taxes = grossPay * 0.15;
    console.log(`Taxes (15%): $${grossPay.toFixed(2)} x 0.15 = $${taxes.toFixed(2)}`)
    return taxes;
}

function processPayroll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;
    return {
        name: employee.name,
        basePay: basePay,
        overtimePay:overtimePay,
        grossPay:grossPay,
        netPay: netPay
    };
}

const payrollResults = [];

for (let i = 0; i < employees.length; i++) {
    const result = processPayroll(employees[i]);
    payrollResults.push(result);
}
for (let i = 0; i < payrollResults.length; i++) {
    const result = payrollResults[i];
    
}