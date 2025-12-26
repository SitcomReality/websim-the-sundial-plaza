import * as THREE from 'three';

export class Pool {
    constructor() {
        this.mesh = new THREE.Group();
        this.mesh.position.set(5, 0.1, 2);
        this.mesh.userData.interactionId = 'pool';

        const geo = new THREE.CircleGeometry(3, 32);
        const mat = new THREE.MeshStandardMaterial({
            color: 0x0044ff,
            roughness: 0.0,
            metalness: 0.5,
            normalMap: new THREE.TextureLoader().load('./water_normal.png')
        });
        this.water = new THREE.Mesh(geo, mat);
        this.water.rotation.x = -Math.PI / 2;
        this.mesh.add(this.water);
        
        // Rim
        const rimGeo = new THREE.TorusGeometry(3.1, 0.2, 16, 32);
        const rimMat = new THREE.MeshStandardMaterial({ color: 0x888888 });
        this.rim = new THREE.Mesh(rimGeo, rimMat);
        this.rim.rotation.x = -Math.PI / 2;
        this.mesh.add(this.rim);
    }

    updateState(props, momentIndex) {
        if (props.phase === 'dry') {
            this.water.visible = false;
        } else {
            this.water.visible = true;
            if (props.pollution > 50) {
                this.water.material.color.setHex(0x440044); // Tainted
            } else {
                this.water.material.color.setHex(0x0044ff); // Clean
            }
        }
    }

    animate(dt) {
        if (this.water.visible) {
            // Animate normal map for ripples
            const offset = (performance.now() / 1000) * 0.1;
            this.water.material.normalMap.offset.set(offset, offset);
        }
    }
}