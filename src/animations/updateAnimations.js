import * as THREE from "three";

import { redLight, greenLight } from "../station/navigation";
import { engineGlows } from "../spacecraft/ship";
import { searchLight } from "../lighting/spotLights";

// ======================================================
// ANIMATIONS
// ======================================================

const clock = new THREE.Clock();

// =====================================
// Animation State
// =====================================

let shipsPaused = false;

// =====================================
// Store Initial Position
// =====================================

let baseStationY = null;

// =====================================
// Toggle Ship Animation
// =====================================

export function toggleShips() {

    shipsPaused = !shipsPaused;

}

// =====================================
// Navigation Lights
// =====================================

function updateNavigationLights(elapsedTime) {

    if (!redLight || !greenLight) return;

    // Blink alternately every half second
    const blink = Math.floor(elapsedTime * 2) % 2;

    redLight.visible = blink === 0;

    greenLight.visible = blink === 1;

}

// =====================================
// Searchlight Animation
// =====================================

function updateSearchLight(elapsedTime) {

    if (!searchLight) return;

    const radius = 8;

    searchLight.target.position.x =
        Math.cos(elapsedTime * 0.5) * radius;

    searchLight.target.position.z =
        Math.sin(elapsedTime * 0.5) * radius;

    searchLight.target.updateMatrixWorld();

}

// =====================================
// Engine Glow Animation
// =====================================

function updateEngineGlow(elapsedTime) {

    engineGlows.forEach(glow => {

        glow.material.emissiveIntensity =
            3 + Math.sin(elapsedTime * 8) * 1.5;

    });

}

// =====================================
// Update Animations
// =====================================

export function updateAnimations(station, ships, planet) {

    const elapsedTime = clock.getElapsedTime();

    // =====================================
    // Update Effects
    // =====================================

    updateNavigationLights(elapsedTime);

    updateEngineGlow(elapsedTime);

    updateSearchLight(elapsedTime);

    // =====================================
    // Planet Rotation
    // =====================================

    if (planet) {

        planet.rotation.y += 0.0015;

    }

    // =====================================
    // Save Original Station Position
    // =====================================

    if (baseStationY === null) {

        baseStationY = station.position.y;

    }

    // =====================================
    // Station Rotation
    // =====================================

    station.rotation.y = elapsedTime * 0.15;

    // =====================================
    // Station Floating
    // =====================================

    station.position.y =
        baseStationY + Math.sin(elapsedTime * 0.5) * 0.4;

    // =====================================
    // Station Rocking
    // =====================================

    station.rotation.x =
        Math.sin(elapsedTime * 0.4) * 0.02;

    station.rotation.z =
        Math.cos(elapsedTime * 0.35) * 0.015;

    // =====================================
    // Spacecraft Animation
    // =====================================

    if (!shipsPaused) {

        ships.forEach(ship => {

            ship.angle += ship.speed * 0.01;

            // Elliptical Orbit
            ship.mesh.position.x =
                Math.cos(ship.angle) * ship.radiusX;

            ship.mesh.position.z =
                Math.sin(ship.angle) * ship.radiusZ;

            // Gentle Vertical Movement
            ship.mesh.position.y =
                Math.sin(ship.angle * 2) * 1.2;

            // Face Direction of Travel
            ship.mesh.rotation.y =
                -ship.angle + Math.PI / 2;

        });

    }

}