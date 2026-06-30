import * as THREE from "three";

// ======================================================
// LIGHTING SYSTEM
// ======================================================
// Creates:
// - Ambient Light
// - Directional Light (Sun)
// ======================================================

// =====================================
// Ambient Light
// =====================================

export const ambientLight = new THREE.AmbientLight(

    0xffffff,
    0.35

);

// =====================================
// Directional Light (Sun)
// =====================================

export const sunLight = new THREE.DirectionalLight(

    0xffffff,
    2.0

);

sunLight.position.set(
    40,
    30,
    20
);

// =====================================
// Day / Eclipse State
// =====================================

let dayMode = true;

// =====================================
// Toggle Day / Eclipse
// =====================================

export function toggleDayNight() {

    dayMode = !dayMode;

    if (dayMode) {

        ambientLight.intensity = 0.35;

        sunLight.intensity = 2.0;

    }

    else {

        ambientLight.intensity = 0.08;

        sunLight.intensity = 0.35;

    }

}