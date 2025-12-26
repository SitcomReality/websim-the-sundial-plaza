import * as THREE from 'three';

export class Lighting {
    constructor(scene) {
        this.scene = scene;
        
        this.ambient = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(this.ambient);

        this.dirLight = new THREE.DirectionalLight(0xffffff, 1);
        this.dirLight.position.set(5, 10, 5);
        this.dirLight.castShadow = true;
        this.scene.add(this.dirLight);
        
        // Point light for magic effects
        this.magicLight = new THREE.PointLight(0x00ffff, 0, 10);
        this.magicLight.position.set(0, 2, 0);
        this.scene.add(this.magicLight);
    }

    update(state) {
        const moment = state.moment;
        
        // Adjust lighting based on moment ID
        if (moment.id === 5) { // Void
            this.dirLight.intensity = 0.1;
            this.ambient.color.setHex(0xaa00ff);
            this.magicLight.intensity = 2;
        } else if (moment.id === 3) { // Fracture
            this.dirLight.color.setHex(0xffaaaa);
            this.ambient.color.setHex(0x550000);
            this.magicLight.intensity = 0;
        } else {
            this.dirLight.intensity = 1;
            this.dirLight.color.setHex(0xffffff);
            this.ambient.color.setHex(0xffffff);
            this.magicLight.intensity = 0;
        }
    }
}