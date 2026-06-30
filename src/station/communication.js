import * as THREE from "three";

// ======================================================
// COMMUNICATION TOWER
// ======================================================
// Creates one communication tower consisting of:
// - Base
// - Mast
// - Antenna Dish
// ======================================================

export function createCommunicationTower() {

    const tower = new THREE.Group();

    // =====================================
    // Materials
    // =====================================

    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0xc7cdd4,
        metalness: 0.9,
        roughness: 0.3
    });

    const darkMaterial = new THREE.MeshStandardMaterial({
        color: 0x4b5563,
        metalness: 0.8,
        roughness: 0.4
    });

    // =====================================
    // Base
    // =====================================

    const base = new THREE.Mesh(

        new THREE.CylinderGeometry(0.25, 0.25, 0.4, 16),

        darkMaterial

    );

    tower.add(base);

    // =====================================
    // Mast
    // =====================================

    const mast = new THREE.Mesh(

        new THREE.CylinderGeometry(0.05, 0.05, 2.5, 12),

        metalMaterial

    );

    mast.position.y = 1.25;

    tower.add(mast);

    // =====================================
    // Dish
    // =====================================

    const dish = new THREE.Mesh(

        new THREE.SphereGeometry(
            0.45,
            24,
            24,
            0,
            Math.PI
        ),

        metalMaterial

    );

    dish.rotation.x = Math.PI / 2;
    dish.position.y = 2.7;

    tower.add(dish);

    return tower;

}