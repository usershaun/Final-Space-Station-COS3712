import * as THREE from "three";

const textureLoader = new THREE.TextureLoader();
const earthTexture = textureLoader.load("/textures/earth.jpg");
// ======================================================
// PLANET
// ======================================================
// Creates the planet in the background.
// ======================================================

export function createPlanet() {

    const planetMaterial = new THREE.MeshStandardMaterial({

        map: earthTexture,
        roughness: 0.9,
        metalness: 0.0

    });

    const planet = new THREE.Mesh(

        new THREE.SphereGeometry(
            20,
            64,
            64
        ),

        planetMaterial

    );

    // Position behind the station
    planet.position.set(
        30,
        -50,
        -110
    );

    return planet;

}