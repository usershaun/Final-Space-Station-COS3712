import * as THREE from "three";

// ======================================================
// TEXTURES
// ======================================================

const textureLoader = new THREE.TextureLoader();

const metalTexture = textureLoader.load("/textures/metal.jpg");
const metalNormal = textureLoader.load("/textures/metalNormal.jpg");

export function createCore() {

    const core = new THREE.Group();

    // =====================================
    // Materials
    // =====================================

    const metalMaterial = new THREE.MeshStandardMaterial({

        map: metalTexture,
        normalMap: metalNormal,

        metalness: 0.9,
        roughness: 1.2,

    });

    const darkMaterial = new THREE.MeshStandardMaterial({

        color: 0x4b5563,

        metalness: 0.8,
        roughness: 0.4

    });

    // =====================================
    // Main Core
    // =====================================

    const body = new THREE.Mesh(

        new THREE.CylinderGeometry(1.4, 1.4, 8, 32),

        metalMaterial

    );

    core.add(body);

    // =====================================
    // Top Hub
    // =====================================

    const topHub = new THREE.Mesh(

        new THREE.SphereGeometry(1.15, 32, 32),

        metalMaterial

    );

    topHub.position.y = 4;

    core.add(topHub);

    // =====================================
    // Bottom Hub
    // =====================================

    const bottomHub = topHub.clone();

    bottomHub.position.y = -4;

    core.add(bottomHub);

    // =====================================
    // Structural Rings
    // =====================================

    const ringGeometry = new THREE.TorusGeometry(

        2,
        0.12,
        16,
        64

    );

    const ringPositions = [2.5, 0, -2.5];

    ringPositions.forEach((y) => {

        const ring = new THREE.Mesh(

            ringGeometry,

            darkMaterial

        );

        ring.rotation.x = Math.PI / 2;

        ring.position.y = y;

        core.add(ring);

    });

    // =====================================
    // Support Struts
    // =====================================

    const strutGeometry = new THREE.CylinderGeometry(

        0.05,
        0.05,
        4,
        8

    );

    for (let i = 0; i < 4; i++) {

        const strut = new THREE.Mesh(

            strutGeometry,

            darkMaterial

        );

        strut.rotation.z = Math.PI / 2;

        const angle = i * Math.PI / 2;

        strut.position.set(

            Math.cos(angle) * 2,
            0,
            Math.sin(angle) * 2

        );

        strut.rotation.y = angle;

        core.add(strut);

    }

    return core;

}