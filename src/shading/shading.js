import * as THREE from "three";

// ======================================================
// SHADING SYSTEM
// ======================================================

export const SHADING = {

    PHONG: 0,
    GOURAUD: 1,
    FLAT: 2

};

let currentShading = SHADING.PHONG;

// ======================================================
// APPLY SHADING
// ======================================================

export function applyShading(scene) {

    scene.traverse((child) => {

        if (!child.isMesh) return;

        const oldMaterial = child.material;

        switch (currentShading) {

            // =====================================
            // PHONG SHADING
            // =====================================

            case SHADING.PHONG:

                child.material = new THREE.MeshPhongMaterial({

                    color: oldMaterial.color,

                    map: oldMaterial.map,

                    normalMap: oldMaterial.normalMap,

                    envMap: oldMaterial.envMap,

                    emissive: oldMaterial.emissive,

                    emissiveIntensity: oldMaterial.emissiveIntensity,

                    flatShading: false

                });

                break;

            // =====================================
            // GOURAUD SHADING (Lambert)
            // =====================================

            case SHADING.GOURAUD:

                child.material = new THREE.MeshLambertMaterial({

                    color: oldMaterial.color,

                    map: oldMaterial.map,

                    emissive: oldMaterial.emissive,

                    emissiveIntensity: oldMaterial.emissiveIntensity

                });

                break;

            // =====================================
            // FLAT SHADING
            // =====================================

            case SHADING.FLAT:

                child.material = new THREE.MeshPhongMaterial({

                    color: oldMaterial.color,

                    map: oldMaterial.map,

                    normalMap: oldMaterial.normalMap,

                    envMap: oldMaterial.envMap,

                    emissive: oldMaterial.emissive,

                    emissiveIntensity: oldMaterial.emissiveIntensity,

                    flatShading: true

                });

                break;

        }

    });

}

// ======================================================
// CHANGE SHADING MODE
// ======================================================

export function nextShading(scene) {

    currentShading++;

    if (currentShading > SHADING.FLAT) {

        currentShading = SHADING.PHONG;

    }

    applyShading(scene);

}

// ======================================================
// CURRENT SHADING MODE
// ======================================================

export function getCurrentShading() {

    switch (currentShading) {

        case SHADING.PHONG:
            return "Phong";

        case SHADING.GOURAUD:
            return "Gouraud";

        case SHADING.FLAT:
            return "Flat";

    }

}