import * as THREE from "three";

// ======================================================
// SPOTLIGHTS
// ======================================================
// Creates:
// - Docking Guidance Lights
// - Rotating Searchlight
// ======================================================

export let searchLight;

export function createSpotLights() {

    const lights = new THREE.Group();

    // =====================================
    // Left Docking Spotlight
    // =====================================

    const leftSpot = new THREE.SpotLight(
        0xffffff,
        4
    );

    leftSpot.position.set(-4, 2, 0);

    leftSpot.angle = Math.PI / 8;
    leftSpot.penumbra = 0.5;
    leftSpot.distance = 20;

    leftSpot.target.position.set(-12, 0, 0);

    lights.add(leftSpot);
    lights.add(leftSpot.target);

    // =====================================
    // Right Docking Spotlight
    // =====================================

    const rightSpot = new THREE.SpotLight(
        0xffffff,
        4
    );

    rightSpot.position.set(4, 2, 0);

    rightSpot.angle = Math.PI / 8;
    rightSpot.penumbra = 0.5;
    rightSpot.distance = 20;

    rightSpot.target.position.set(12, 0, 0);

    lights.add(rightSpot);
    lights.add(rightSpot.target);

    // =====================================
    // Rotating Searchlight
    // =====================================

    searchLight = new THREE.SpotLight(
        0x88ccff,
        5
    );

    searchLight.position.set(0, 5, 0);

    searchLight.angle = Math.PI / 10;
    searchLight.penumbra = 0.6;
    searchLight.distance = 35;

    searchLight.target.position.set(8, 5, 0);

    lights.add(searchLight);
    lights.add(searchLight.target);

    return lights;

}