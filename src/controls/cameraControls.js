import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { camera, renderer } from "../scene";

// ======================================================
// CAMERA CONTROLS
// ======================================================

export const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.08;

controls.enableZoom = true;
controls.enablePan = true;

controls.minDistance = 8;
controls.maxDistance = 80;

controls.target.set(0, 0, 0);

// =====================================
// Keyboard Movement
// =====================================

const movement = {
    w: false,
    s: false,
    a: false,
    d: false,
    q: false,
    e: false
};

window.addEventListener("keydown", (event) => {

    const key = event.key.toLowerCase();

    if (key in movement) {

        movement[key] = true;

    }

});

window.addEventListener("keyup", (event) => {

    const key = event.key.toLowerCase();

    if (key in movement) {

        movement[key] = false;

    }

});

export function updateCamera() {

    const speed = 0.15;

    const forward = new THREE.Vector3();

    camera.getWorldDirection(forward);

    forward.normalize();

    const right = new THREE.Vector3();

    right.crossVectors(forward, camera.up).normalize();

    if (movement.w) {

        camera.position.add(forward.clone().multiplyScalar(speed));
        controls.target.add(forward.clone().multiplyScalar(speed));

    }

    if (movement.s) {

        camera.position.add(forward.clone().multiplyScalar(-speed));
        controls.target.add(forward.clone().multiplyScalar(-speed));

    }

    if (movement.a) {

        camera.position.add(right.clone().multiplyScalar(-speed));
        controls.target.add(right.clone().multiplyScalar(-speed));

    }

    if (movement.d) {

        camera.position.add(right.clone().multiplyScalar(speed));
        controls.target.add(right.clone().multiplyScalar(speed));

    }

    if (movement.q) {

        camera.position.y += speed;
        controls.target.y += speed;

    }

    if (movement.e) {

        camera.position.y -= speed;
        controls.target.y -= speed;

    }

    controls.update();

}

// ======================================================
// CAMERA PRESETS
// ======================================================

export function setExternalView() {

    camera.position.set(0, 10, 30);

    controls.target.set(0, 0, 0);

    controls.update();

}

export function setDockingView() {

    camera.position.set(8, 0, 0);

    controls.target.set(0, 0, 0);

    controls.update();

}

export function setTopView() {

    camera.position.set(0, 30, 0);

    controls.target.set(0, 0, 0);

    controls.update();

}