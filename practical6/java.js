// =====================================================
// 1. setTimeout() - Display promotional message
// =====================================================

setTimeout(function () {

    document.getElementById("offer").innerHTML =
        "🎉 Special Offer: Get 20% OFF on selected travel packages!";

}, 3000);


// =====================================================
// 2. setInterval() - Dynamically update promotional message
// =====================================================

const offers = [
    "🎉 Get 20% OFF on Goa Packages!",
    "🏔️ Special Manali Package Available!",
    "🌴 Explore Kerala with WanderGo!",
    "🏰 Discover Jaipur at an amazing price!"
];

let offerIndex = 0;

setInterval(function () {

    document.getElementById("offer").innerHTML =
        offers[offerIndex];

    offerIndex++;

    if (offerIndex >= offers.length) {
        offerIndex = 0;
    }

}, 5000);


// =====================================================
// 3. Callback Function
// =====================================================

function performTask(taskName, callback) {

    console.log("Starting task: " + taskName);

    setTimeout(function () {

        console.log(taskName + " completed.");

        callback();

    }, 2000);
}


// Callback function execution

function firstTaskCompleted() {

    console.log("First asynchronous task completed.");

    performTask("Second Task", function () {

        console.log("All asynchronous tasks completed.");

    });
}


// Start callback demonstration

performTask("First Task", firstTaskCompleted);


// =====================================================
// 4. Fetch API - Retrieve JSON data
// =====================================================

async function loadPackages() {

    const container = document.getElementById("packageContainer");
    const loading = document.getElementById("loading");

    loading.innerHTML = "Loading packages...";
    container.innerHTML = "";

    try {

        const response = await fetch("packages.json");

        if (!response.ok) {
            throw new Error("JSON file could not be loaded");
        }

        const packages = await response.json();

        loading.innerHTML = "Packages loaded successfully!";

        packages.forEach(function (packageData) {

            const card = document.createElement("div");

            card.className = "package";

            card.innerHTML = `
                <h3>${packageData.destination}</h3>
                <p><b>Duration:</b> ${packageData.duration}</p>
                <p><b>Price:</b> ₹${packageData.price}</p>
                <p>${packageData.description}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {

        loading.innerHTML =
            "Error loading travel packages: " + error.message;

    }
}


// =====================================================
// 5. Display JSON data dynamically
// =====================================================

function displayPackages(packages) {

    const container =
        document.getElementById("packageContainer");

    container.innerHTML = "";

    packages.forEach(function (pkg) {

        const card = document.createElement("div");

        card.className = "package";

        card.innerHTML = `
            <h3>${pkg.destination}</h3>

            <p>
                <strong>Duration:</strong>
                ${pkg.duration}
            </p>

            <p>
                <strong>Price:</strong>
                ₹${pkg.price}
            </p>

            <p>
                ${pkg.description}
            </p>

            <button
                onclick="selectDestination('${pkg.destination}')">
                Select
            </button>
        `;

        container.appendChild(card);

    });
}