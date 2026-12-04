// MOON ROTATING ARRAY - EARTH ORBIT SIMULATOR

// 1. Create an array of 12 orbital positions.
const moonOrbit = [
    0, 30, 60, 90, 120, 150,
    180, 210, 240, 270, 300, 330
];

// 2. Initialize the orbital index.
let currentIndex = 0;

// 3. Set orbital direction.
let direction = 1;

// 4. Display the orbital system.
function displayOrbit() {

    const angle = moonOrbit[currentIndex];

    const radians = angle * Math.PI / 180;

    const radius = 384400; // Average distance in kilometers

    const x = Math.cos(radians) * radius;
    const y = Math.sin(radians) * radius;

    console.clear();

    console.log("🌍 EARTH - MOON ORBIT ARRAY");
    console.log("--------------------------------");

    console.log("Earth: Center of Orbit 🌍");
    console.log("Moon: 🌙");
    console.log("Array Index:", currentIndex);
    console.log("Rotation:", angle + "°");

    console.log("Moon X:", x.toFixed(2), "km");
    console.log("Moon Y:", y.toFixed(2), "km");

    console.log("\nORBITAL ARRAY:");

    moonOrbit.forEach((position, index) => {

        console.log(
            index === currentIndex ? "🌙 -->" : "     ",
            `[${index}]`,
            position + "°"
        );

    });

    console.log("--------------------------------");
}

// 5. Rotate the array forward.
function rotateForward() {

    currentIndex =
        (currentIndex + 1) % moonOrbit.length;

    displayOrbit();
}

// 6. Rotate the array backward.
function rotateBackward() {

    currentIndex =
        (currentIndex - 1 + moonOrbit.length)
        % moonOrbit.length;

    displayOrbit();
}

// 7. Rotate the Moon 360 degrees.
function completeOrbit() {

    for (let i = 0; i < moonOrbit.length; i++) {

        rotateForward();

    }

}

// 8. Reverse the orbital direction.
function reverseOrbit() {

    direction *= -1;

    console.log(
        direction === 1
            ? "Moon orbit direction: Forward"
            : "Moon orbit direction: Reverse"
    );
}

// 9. Automatically rotate the Moon.
function startOrbit() {

    if (window.moonTimer) {
        clearInterval(window.moonTimer);
    }

    window.moonTimer = setInterval(() => {

        if (direction === 1) {
            rotateForward();
        } else {
            rotateBackward();
        }

    }, 500);
}

// 10. Stop the orbital simulation.
function stopOrbit() {

    clearInterval(window.moonTimer);

    window.moonTimer = null;

    console.log("Moon orbit stopped.");
}

// 11. Reset the Moon.
function resetOrbit() {

    stopOrbit();

    currentIndex = 0;

    direction = 1;

    displayOrbit();
}

// 12. Initialize simulation.
displayOrbit();

// Run these commands individually:
// startOrbit();
// stopOrbit();
// rotateForward();
// rotateBackward();
// completeOrbit();
// reverseOrbit();
// resetOrbit();
