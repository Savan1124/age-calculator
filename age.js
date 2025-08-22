// script.js
document.getElementById('ageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const birthdateInput = document.getElementById('birthdate').value;
    const resultDiv = document.getElementById('result');

    if (!birthdateInput) {
        resultDiv.textContent = '🚫 Please select a valid birthdate.';
        return;
    }

    const birthDate = new Date(birthdateInput);
    const today = new Date();

    if (birthDate > today) {
        resultDiv.textContent = '🚫 Birthdate cannot be in the future.';
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    resultDiv.textContent = `🎯 You are ${years} years, ${months} months, and ${days} days old.`;
});