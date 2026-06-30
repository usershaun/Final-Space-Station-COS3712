import * as THREE from "three";

export function createDockingModule() {

    const docking = new THREE.Group();

    // =====================================
    // Materials
    // =====================================

    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0xb8c2cc,
        metalness: 0.9,
        roughness: 0.25
    });

    const darkMaterial = new THREE.MeshStandardMaterial({
        color: 0x4b5563,
        metalness: 0.8,
        roughness: 0.4
    });

    // =====================================
    // Connecting Arm
    // =====================================

    const arm = new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.12,
            0.12,
            2.2,
            16
        ),

        darkMaterial

    );

    arm.rotation.z = Math.PI / 2;
    arm.position.x = 1.1;

    docking.add(arm);

    // =====================================
    // Docking Tube
    // =====================================

    const tube = new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.45,
            0.45,
            2,
            24
        ),

        metalMaterial

    );

    tube.rotation.z = Math.PI / 2;
    tube.position.x = 2.8;

    docking.add(tube);

    // =====================================
    // Docking Port
    // =====================================

    const port = new THREE.Mesh(

        new THREE.CylinderGeometry(
            0.55,
            0.55,
            0.2,
            24
        ),

        darkMaterial

    );

    port.rotation.z = Math.PI / 2;
    port.position.x = 3.9;

    docking.add(port);

    return docking;

}