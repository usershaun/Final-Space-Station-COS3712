import * as THREE from "three";

// ======================================================
// TEXTURE LOADER
// ======================================================

const textureLoader = new THREE.TextureLoader();

const solarTexture = textureLoader.load("/textures/solarPanel.jpg");

// ======================================================
// SOLAR PANEL ARRAY
// ======================================================
// Creates one solar array consisting of:
// - Support Truss
// - Panel Frame
// - Solar Cells
// ======================================================

export function createSolarArray() {

    const solarArray = new THREE.Group();

    // =====================================
    // Materials
    // =====================================

    const frameMaterial = new THREE.MeshStandardMaterial({

        color: 0xb0b7c3,
        metalness: 0.9,
        roughness: 0.3

    });

    const cellMaterial = new THREE.MeshPhongMaterial({

        map: solarTexture,
        metalness: 0.4,
        roughness: 0.5

    });

    // =====================================
    // Support Truss
    // =====================================

    const truss = new THREE.Mesh(

        new THREE.BoxGeometry(
            8,
            0.12,
            0.12
        ),

        frameMaterial

    );

    truss.position.x = 4;

    solarArray.add(truss);

    // =====================================
    // Panel Frame
    // =====================================

    const frame = new THREE.Mesh(

        new THREE.BoxGeometry(
            3.5,
            5,
            0.12
        ),

        frameMaterial

    );

    frame.position.x = 9;

    solarArray.add(frame);

    // =====================================
    // Solar Cells
    // =====================================

    const rows = 5;
    const columns = 4;

    const cellWidth = 0.6;
    const cellHeight = 0.7;

    const spacingX = 0.75;
    const spacingY = 0.85;

    for (let row = 0; row < rows; row++) {

        for (let col = 0; col < columns; col++) {

            const cell = new THREE.Mesh(

                new THREE.BoxGeometry(
                    cellWidth,
                    cellHeight,
                    0.03
                ),

                cellMaterial

            );

            cell.position.set(

                9 + (col - 1.5) * spacingX,

                (row - 2) * spacingY,

                0.09

            );

            solarArray.add(cell);

        }

    }

    return solarArray;

}