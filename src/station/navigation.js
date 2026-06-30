import * as THREE from "three";

// ======================================================
// NAVIGATION LIGHTS
// ======================================================

export let redLight;
export let greenLight;

export function createNavigationLights() {

    const navigation = new THREE.Group();

    // =============================
    // Materials
    // =============================

    const redMaterial = new THREE.MeshStandardMaterial({
        color: 0xff0000,
        emissive: 0xff0000,
        emissiveIntensity: 4
    });

    const greenMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ff55,
        emissive: 0x00ff55,
        emissiveIntensity: 4
    });

    // =============================
    // Red Beacon
    // =============================

    redLight = new THREE.Mesh(

        new THREE.SphereGeometry(0.18, 20, 20),

        redMaterial

    );

    // Top-right of station
    redLight.position.set(2.6, 2.8, 0);

    navigation.add(redLight);

    // =============================
    // Green Beacon
    // =============================

    greenLight = new THREE.Mesh(

        new THREE.SphereGeometry(0.18, 20, 20),

        greenMaterial

    );

    // Bottom-left of station
    greenLight.position.set(-2.6, -2.8, 0);

    navigation.add(greenLight);

    return navigation;

}