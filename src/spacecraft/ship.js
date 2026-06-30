import * as THREE from "three";

// ======================================================
// SPACECRAFT
// ======================================================
// Creates one spacecraft.
// ======================================================

// Export all engine glow meshes for animation
export const engineGlows = [];

export function createShip() {

    const ship = new THREE.Group();

    // =====================================
    // Materials
    // =====================================

    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0xc9d1d9,
        metalness: 0.9,
        roughness: 0.25
    });

    const wingMaterial = new THREE.MeshStandardMaterial({
        color: 0x4b5563,
        metalness: 0.8,
        roughness: 0.4
    });

    const cockpitMaterial = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        metalness: 0.7,
        roughness: 0.2
    });

    // =====================================
    // Main Body
    // =====================================

    const body = new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.18,
            0.18,
            1.8,
            16
        ),

        bodyMaterial

    );

    body.rotation.z = Math.PI / 2;

    ship.add(body);

    // =====================================
    // Cockpit
    // =====================================

    const cockpit = new THREE.Mesh(

        new THREE.SphereGeometry(
            0.22,
            16,
            16
        ),

        cockpitMaterial

    );

    cockpit.position.x = 0.95;

    ship.add(cockpit);

    // =====================================
    // Left Wing
    // =====================================

    const leftWing = new THREE.Mesh(

        new THREE.BoxGeometry(
            0.7,
            0.05,
            0.4
        ),

        wingMaterial

    );

    leftWing.position.set(
        0,
        0,
        0.4
    );

    ship.add(leftWing);

    // =====================================
    // Right Wing
    // =====================================

    const rightWing = leftWing.clone();

    rightWing.position.z = -0.4;

    ship.add(rightWing);

    // =====================================
    // Engine
    // =====================================

    const engine = new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.12,
            0.12,
            0.25,
            12
        ),

        wingMaterial

    );

    engine.rotation.z = Math.PI / 2;
    engine.position.x = -1;

    ship.add(engine);

    // =====================================
    // Engine Glow
    // =====================================

    const glowMaterial = new THREE.MeshStandardMaterial({

        color: 0x4fc3ff,
        emissive: 0x4fc3ff,
        emissiveIntensity: 3

    });

    const glow = new THREE.Mesh(

        new THREE.SphereGeometry(
            0.09,
            16,
            16
        ),

        glowMaterial

    );

    glow.position.x = -1.15;

    ship.add(glow);

    // Save glow for animation
    engineGlows.push(glow);

    return ship;

}