function formatMoney(value) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(value);
}

function calculate() {

    const amount = Number(
        document.getElementById("amount").value
    );

    const years = Number(
        document.getElementById("years").value
    );

    const months = Number(
        document.getElementById("months").value
    );

    const annualRate = Number(
        document.getElementById("rate").value
    );

    const termMonths = (years * 12) + months;

    if (!amount || termMonths <= 0) {

        document.getElementById("monthlyPayment").textContent = "$0.00";
        document.getElementById("monthlyInterest").textContent = "$0.00";
        document.getElementById("totalInterest").textContent = "$0.00";
        document.getElementById("totalPaid").textContent = "$0.00";

        return;
    }

    const monthlyRate = annualRate / 100 / 12;

    let monthlyPayment = 0;

    if (monthlyRate === 0) {

        monthlyPayment = amount / termMonths;

    } else {

        const factor =
            Math.pow(1 + monthlyRate, termMonths);

        monthlyPayment =
            amount *
            ((monthlyRate * factor) / (factor - 1));
    }

    const totalPaid =
        monthlyPayment * termMonths;

    const totalInterest =
        totalPaid - amount;

    const averageMonthlyInterest =
        totalInterest / termMonths;

    document.getElementById("monthlyPayment").textContent =
        formatMoney(monthlyPayment);

    document.getElementById("monthlyInterest").textContent =
        formatMoney(averageMonthlyInterest);

    document.getElementById("totalInterest").textContent =
        formatMoney(totalInterest);

    document.getElementById("totalPaid").textContent =
        formatMoney(totalPaid);

    const hero = document.getElementById("heroPayment");

    if (hero) {
        hero.textContent =
            formatMoney(monthlyPayment);
    }
}

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", calculate);
});

calculate();