const form = document.getElementById("calculatorForm");
const resultMessage = document.getElementById("h2");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const boy = document.getElementById("boy");
    const girl = document.getElementById("girl");

    const firstName = boy.value.trim();
    const secondName = girl.value.trim();

    if (!firstName || !secondName) {
        resultMessage.textContent = "Please enter both names to continue.";
        return;
    }

    const result = (firstName.length + secondName.length) % 100;
    resultMessage.textContent = `Your love compatibility is ${result}%.`;
    form.reset();
});