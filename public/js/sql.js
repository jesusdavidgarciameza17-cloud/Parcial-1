// ========== ABILITY  ==========

const postButton = document.getElementById("postBtn");
const skillInput = document.getElementById("skill");
const getAllButton = document.getElementById("getAllBtn");
const idInput = document.getElementById("id");
const getOneButton = document.getElementById("getOneBtn");

postButton.addEventListener('click', async function () {
    const data = {
        name: skillInput.value
    };

    try {
        const response = await fetch('/talent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const message = await response.json();
        document.getElementById('postSqlResult').innerText = JSON.stringify(message);
    } catch (error) {
        console.error(error);
    }
});

getAllButton.addEventListener('click', async function () {
    const response = await fetch('/talent');
    const data = await response.json();

    const list = document.getElementById('getAllResult');
    list.innerHTML = '';

    data.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = JSON.stringify(entry);
        list.appendChild(li);
    });
});

getOneButton.addEventListener('click', async function () {
    const id = idInput.value;

    const response = await fetch(`/talent/${id}`);
    const data = await response.json();

    const resultContainer = document.getElementById('getOneResult');
    resultContainer.innerHTML = '';

    Object.entries(data).forEach(([key, value]) => {
        const li = document.createElement('li');
        li.textContent = `${key}: ${value}`;
        resultContainer.appendChild(li);
    });
});




const postJobButton = document.getElementById("postJobBtn");
const jobNameInput = document.getElementById("jobName");
const jobOfferInput = document.getElementById("jobOffer");
const getAllJobButton = document.getElementById("getAllJobBtn");
const jobIdInput = document.getElementById("jobId");
const getOneJobButton = document.getElementById("getOneJobBtn");

postJobButton.addEventListener('click', async function () {
    const data = {
        id_empresa: 1, 
        title: jobNameInput.value,
        description: jobOfferInput.value
    };

    try {
        const response = await fetch('/job', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const message = await response.json();
        document.getElementById('postJobResult').innerText = JSON.stringify(message);
    } catch (error) {
        console.error(error);
    }
});

getAllJobButton.addEventListener('click', async function () {
    const response = await fetch('/job');
    const data = await response.json();

    const list = document.getElementById('getAllJobResult');
    list.innerHTML = '';

    data.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = JSON.stringify(entry);
        list.appendChild(li);
    });
});

getOneJobButton.addEventListener('click', async function () {
    const id = jobIdInput.value;

    const response = await fetch(`/job/${id}`);
    const data = await response.json();

    const resultContainer = document.getElementById('getOneJobResult');
    resultContainer.innerHTML = '';

    Object.entries(data).forEach(([key, value]) => {
        const li = document.createElement('li');
        li.textContent = `${key}: ${value}`;
        resultContainer.appendChild(li);
    });
});




const applyBtn = document.getElementById("applyBtn");
const candidateIdInput = document.getElementById("candidateId");
const offerIdInput = document.getElementById("offerId");

applyBtn.addEventListener('click', async function () {
    const data = {
        id_candidate: candidateIdInput.value,
        id_offer: offerIdInput.value
    };

    try {
        const response = await fetch('/postular', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        document.getElementById('applyResult').innerText =
            JSON.stringify(result);

    } catch (error) {
        console.error(error);
    }
});