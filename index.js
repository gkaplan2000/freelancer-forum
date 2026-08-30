/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === 1 ===
function getFreelancer (){
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
    const rate = Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min) + PRICE_RANGE.min);

    return {name, occupation, rate};
}

// === 2 ====
const freelancers = Array.from({length : NUM_FREELANCERS}, getFreelancer);

// === 3/7? ===
function getAvgRate (){
    const sum = freelancers.reduce((currentSum, freelancer) => currentSum + freelancer.rate, 0);
    const avg = sum / freelancers.length;
    return avg;
}

// === 4 ===
const avgRate = getAvgRate();

// === 5 ===
function html_freelancer(freelancer){
    const {name, occupation, rate} = freelancer;
    const $row = document.createElement("tr");

    $row.classList.add("freelancer");
    $row.innerHTML=`
        <td>${name}</td>
        <td>${occupation}</td>
        <td>$${rate}</td>
    `
    return $row;
}

// === 6 ===
function html_freelancers(){
    const $tbody = document.createElement("tbody");
    $tbody.classList.add("freelancers");

    const $rows = freelancers.map(html_freelancer);
    $tbody.replaceChildren(...$rows);

    console.log($tbody);
    return $tbody;
}

// === 8 (RENDER) ===
function render(){
    const $app = document.querySelector("#app");

    $app.innerHTML = `
        <h1>Freelancer Forum</h1>
        <p class="rate">The average rate is ${avgRate}</p>
        <table>
            <thead>
                <th>Name</th>
                <th>Occupation</th>
                <th>Rate</th>
            </thead>
            <tbody id="FreelancerRows"></tbody>
        </table>
    `;

    $app.querySelector("#FreelancerRows").replaceWith(html_freelancers());
}

render();
