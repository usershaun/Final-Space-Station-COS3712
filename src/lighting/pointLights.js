import * as THREE from "three";

// ======================================================
// POINT LIGHTS
// ======================================================
// Creates point lights for:
// - Docking bays
// - Station windows
// ======================================================

export function createPointLights() {

    const lights = new THREE.Group();

    // =====================================
    // Docking Bay Lights
    // =====================================

    const radius = 2;

    for (let i = 0; i < 6; i++) {

        const angle = (i / 6) * Math.PI * 2;

        const light = new THREE.PointLight(

            0xffffff,
            1.5,
            8

        );

        light.position.set(

            Math.cos(angle) * radius,

            0.4,

            Math.sin(angle) * radius

        );

        lights.add(light);

    }

    // =====================================
    // Window Lights
    // =====================================

    const windowLight1 = new THREE.PointLight(

        0xffeeaa,
        1.2,
        6

    );

    windowLight1.position.set(
        0,
        1.5,
        0
    );

    lights.add(windowLight1);

    const windowLight2 = new THREE.PointLight(

        0xffeeaa,
        1.2,
        6

    );

    windowLight2.position.set(
        0,
        -1.5,
        0
    );

    lights.add(windowLight2);

    return lights;

}