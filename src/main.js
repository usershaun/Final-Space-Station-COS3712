import "./style.css";

import { scene, camera, renderer } from "./scene";

import { createStation } from "./station/station";
import { createShips } from "./spacecraft/ships";
import { createPlanet } from "./planet";
import { createPointLights } from "./lighting/pointLights";
import { createSpotLights } from "./lighting/spotLights";

import {
    updateAnimations,
    toggleShips
} from "./animations/updateAnimations";

import {
    updateCamera,
    setExternalView,
    setDockingView,
    setTopView
} from "./controls/cameraControls";

import {
    ambientLight,
    sunLight,
    toggleDayNight
} from "./lighting/lighting";

import {
    nextShading,
    applyShading,
    getCurrentShading
} from "./shading/shading";

// ======================================================
// CREATE SPACE STATION
// ======================================================

const station = createStation();

scene.add(station);

// ======================================================
// POINT LIGHTS
// ======================================================

const pointLights = createPointLights();

station.add(pointLights);

// ======================================================
// SPOTLIGHTS
// ======================================================

const spotLights = createSpotLights();

station.add(spotLights);

// ======================================================
// CREATE PLANET
// ======================================================

const planet = createPlanet();

scene.add(planet);

// ======================================================
// LIGHTING
// ======================================================

scene.add(ambientLight);

scene.add(sunLight);

// ======================================================
// CREATE SPACECRAFT
// ======================================================

const ships = createShips();

ships.forEach(ship => {

    scene.add(ship.mesh);

});

applyShading(scene);

// ======================================================
// KEYBOARD SHORTCUTS
// ======================================================

window.addEventListener("keydown", (event) => {

    // =====================================
    // Pause / Resume Ships
    // =====================================

    if (event.code === "Space") {

        toggleShips();

    }

    // =====================================
// Shading Toggle
// =====================================

if (event.key.toLowerCase() === "t") {

    nextShading(scene);

    console.log(
        "Current Shading:",
        getCurrentShading()
    );

}

    // =====================================
    // Day / Eclipse Toggle
    // =====================================

    if (event.key.toLowerCase() === "l") {

        toggleDayNight();

    }

    // =====================================
    // Camera Presets
    // =====================================

    switch (event.key) {

        case "1":
            setExternalView();
            break;

        case "2":
            setDockingView();
            break;

        case "3":
            setTopView();
            break;

    }

});

// ======================================================
// ANIMATION LOOP
// ======================================================

function animate() {

    requestAnimationFrame(animate);

    // Update animations
    updateAnimations(station, ships, planet);

    // Update camera
    updateCamera();

    // Render scene
    renderer.render(scene, camera);

}

animate();