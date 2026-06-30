import * as THREE from "three";

import { createCore } from "./core";
import { createDockingModule } from "./docking";
import { createSolarArray } from "./solarPanels";
import { createCommunicationTower } from "./communication";
import { createNavigationLights } from "./navigation";

export function createStation() {

    const station = new THREE.Group();

    // Core
    const core = createCore();
    station.add(core);

    // Docking Modules
    const radius = 2;

    for (let i = 0; i < 6; i++) {

        const dock = createDockingModule();
        
        if (i == 0) {
            station.userData.mainDock = dock;
        }

        const angle = (i / 6) * Math.PI * 2;

        dock.position.set(
            Math.cos(angle) * radius,
            0,
            Math.sin(angle) * radius
        );

        dock.rotation.y = angle;

        station.add(dock);
    }

    // Solar Arrays
    const solarDistance = 3.2;

    const rightPanel = createSolarArray();
    rightPanel.position.set(solarDistance, 1.8, 0);
    station.add(rightPanel);

    const leftPanel = createSolarArray();
    leftPanel.rotation.y = Math.PI;
    leftPanel.position.set(-solarDistance, 1.8, 0);
    station.add(leftPanel);

    const frontPanel = createSolarArray();
    frontPanel.rotation.y = Math.PI / 2;
    frontPanel.position.set(0, -1.8, solarDistance);
    station.add(frontPanel);

    const backPanel = createSolarArray();
    backPanel.rotation.y = -Math.PI / 2;
    backPanel.position.set(0, -1.8, -solarDistance);
    station.add(backPanel);

    
// =====================================
// Communication Towers
// =====================================

// Top Tower
const topTower = createCommunicationTower();
topTower.position.set(0, 4.8, 0);

station.add(topTower);

// Bottom Tower
const bottomTower = createCommunicationTower();

bottomTower.rotation.z = Math.PI;
bottomTower.position.set(0, -4.8, 0);

station.add(bottomTower);

// =====================================
// Navigation Lights
// =====================================

const navigation = createNavigationLights();

station.add(navigation);

    return station;
}