import { createShip } from "./ship";

// ======================================================
// SPACECRAFT MANAGER
// ======================================================
// Creates four spacecraft with different orbital paths.
// ======================================================

export function createShips() {

    const ships = [];

    for (let i = 0; i < 4; i++) {

        const ship = createShip();

        ships.push({

            mesh: ship,

            // Starting position around the orbit
            angle: (Math.PI * 2 / 4) * i,

            // Each ship gets its own orbit
            radiusX: 18 + (i * 3),

            radiusZ: 14 + (i * 3),

            // Slightly different speed
            speed: 0.4 + (i * 0.05)

        });

    }

    return ships;

}