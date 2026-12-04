const destination = document.getElementById("destination");
const budget = document.querySelector("#budget");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.querySelector("#result");

const days = document.getElementById("days");
const people = document.querySelector("#people");
const comfort = document.getElementById("comfort");
const resetBtn = document.querySelector("#resetBtn");
const theme = document.getElementById("theme");
const budgetValue = document.querySelector("#budgetValue");
const budgetHint = document.getElementById("budgetHint");
const destinationInfo = document.querySelector("#destinationInfo");
const progressBar = document.getElementById("progressBar");

console.log(destination.value);

function getDayPrice(city) {
    if (city === "almaty") {
        return 18000;
    } else if (city === "astana") {
        return 22000;
    } else if (city === "burabay") {
        return 15000;
    } else {
        return 17000;
    }
}

function getComfortCoefficient(type) {
    if (type === "economy") {
        return 1;
    } else if (type === "comfort") {
        return 1.5;
    } else {
        return 2;
    }
}

function getCityName(city) {
    if (city === "almaty") {
        return "Алматы";
    } else if (city === "astana") {
        return "Астана";
    } else if (city === "burabay") {
        return "Бурабай";
    } else {
        return "Туркестан";
    }
}

function getComfortName(type) {
    if (type === "economy") {
        return "Эконом";
    } else if (type === "comfort") {
        return "Комфорт";
    } else {
        return "Люкс";
    }
}

function getCityDescription(city) {
    if (city === "almaty") {
        return "Алматы - город гор, природы и красивых пейзажей.";
    } else if (city === "astana") {
        return "Астана - современная столица Казахстана с необычной архитектурой.";
    } else if (city === "burabay") {
        return "Бурабай - отличное место для отдыха среди лесов и озёр.";
    } else {
        return "Туркестан - город истории, культуры и архитектурных памятников.";
    }
}

function formatMoney(number) {
    return number.toLocaleString("ru-RU");
}

function updateDestinationInfo() {
    const city = destination.value;
    const description = getCityDescription(city);
    const price = getDayPrice(city);
    destinationInfo.innerHTML = `
        <p>${description}</p>
        <p>Стоимость одного дня: ${formatMoney(price)} ₸.</p>
    `;
}

function getAdvice(cost, budgetNumber) {
    if (cost <= budgetNumber * 0.8) {
        return "Отличный выбор! У вас достаточно средств для комфортного путешествия.";
    } else if (cost <= budgetNumber) {
        return "Бюджета хватает, но запас небольшой. Заложите деньги на непредвиденные расходы.";
    } else if (cost <= budgetNumber * 2) {
        return "Попробуйте уменьшить количество дней или выбрать более экономный вариант отдыха.";
    } else {
        return "Возможно, стоит рассмотреть другое направление или пересмотреть бюджет путешествия.";
    }
}

function calculateTrip() {
    const city = destination.value;
    const comfortType = comfort.value;
    const daysNumber = Number(days.value);
    const peopleNumber = Number(people.value);
    const budgetNumber = Number(budget.value);

    if (budget.value === "" || budgetNumber <= 0 || daysNumber <= 0 || peopleNumber <= 0) {
        result.textContent = "Пожалуйста, заполните все поля корректно!";
        progressBar.style.width = "0%";
        return;
    }

    const dayPrice = getDayPrice(city);
    const coefficient = getComfortCoefficient(comfortType);
    const cost = dayPrice * daysNumber * peopleNumber * coefficient;

    let message = "";
    let color = "";

    if (budgetNumber < cost) {
        message = `К сожалению, вашего бюджета недостаточно. Вам не хватает ${formatMoney(cost - budgetNumber)} ₸.`;
        color = "red";
    } else if (budgetNumber === cost) {
        message = "Ваш бюджет точно совпадает со стоимостью путешествия. Остаток: 0 ₸.";
        color = "orange";
    } else {
        message = `Отлично! Вашего бюджета достаточно! После путешествия у вас останется ${formatMoney(budgetNumber - cost)} ₸.`;
        color = "green";
    }

    result.innerHTML = `
        <h2>Ваше путешествие 🌍</h2>
        <p>Направление: ${getCityName(city)}</p>
        <p>Продолжительность: ${daysNumber} дней</p>
        <p>Путешественников: ${peopleNumber}</p>
        <p>Тип отдыха: ${getComfortName(comfortType)}</p>
        <p>Расчётная стоимость: ${formatMoney(cost)} ₸</p>
        <p>${message}</p>
        <p><b>Рекомендация:</b> ${getAdvice(cost, budgetNumber)}</p>
    `;

    const percent = Math.min(cost / budgetNumber * 100, 100);
    progressBar.style.width = percent + "%";
    progressBar.style.backgroundColor = color;
}

function resetPlanner() {
    destination.value = "almaty";
    days.value = 1;
    people.value = 1;
    comfort.value = "economy";
    budget.value = "";
    result.innerHTML = "<p>Выберите параметры путешествия и нажмите «Рассчитать».</p>";
    budgetValue.textContent = "0";
    budgetHint.textContent = "";
    progressBar.style.width = "0%";
    progressBar.style.backgroundColor = "green";
    updateDestinationInfo();
}

calculateBtn.addEventListener("click", function () {
    calculateTrip();
});

resetBtn.addEventListener("click", resetPlanner);

budget.addEventListener("input", function () {
    const value = Number(budget.value);
    budgetValue.textContent = formatMoney(value);

    if (budget.value === "") {
        budgetHint.textContent = "";
    } else if (value < 50000) {
        budgetHint.textContent = "Небольшой бюджет";
    } else if (value < 200000) {
        budgetHint.textContent = "Средний бюджет";
    } else {
        budgetHint.textContent = "Большой бюджет";
    }
});

destination.addEventListener("change", function () {
    updateDestinationInfo();
});

theme.addEventListener("change", function () {
    if (theme.value === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
});

updateDestinationInfo();