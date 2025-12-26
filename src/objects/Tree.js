import * as THREE from 'three';

export class Tree {
    constructor() {
        this.mesh = new THREE.Group();
        this.mesh.position.set(-5, 0, -2);
        this.mesh.userData.interactionId = 'tree';

        const trunkGeo = new THREE.CylinderGeometry(0.5, 0.8, 3, 6);
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033 });
        this.trunk = new THREE.Mesh(trunkGeo, trunkMat);
        this.trunk.position.y = 1.5;
        this.mesh.add(this.trunk);

        const folGeo = new THREE.IcosahedronGeometry(2, 1);
        const folMat = new THREE.MeshStandardMaterial({ 
            color: 0x22aa44, 
            map: new THREE.TextureLoader().load('./leaves_texture.png'),
            transparent: true
        });
        this.foliage = new THREE.Mesh(folGeo, folMat);
        this.foliage.position.y = 3.5;
        this.mesh.add(this.foliage);
    }

    updateState(props, momentIndex) {
        if (props.phase === 'seed') {
            this.trunk.scale.set(0.1, 0.1, 0.1);
            this.foliage.visible = false;
        } else if (props.phase === 'sapling') {
            this.trunk.scale.set(0.5, 0.5, 0.5);
            this.foliage.scale.set(0.4, 0.4, 0.4);
            this.foliage.visible = true;
        } else if (props.phase === 'dead') {
            this.trunk.scale.set(1, 1, 1);
            this.foliage.visible = false;
            this.trunk.material.color.setHex(0x333333);
        } else if (props.phase === 'ghost') {
            this.trunk.scale.set(1, 1, 1);
            this.foliage.visible = true;
            this.foliage.material.opacity = 0.3;
            this.foliage.material.color.setHex(0xccffff);
        } else {
            // Normal
            this.trunk.scale.set(1, 1, 1);
            this.foliage.scale.set(1, 1, 1);
            this.foliage.visible = true;
            this.foliage.material.opacity = 1.0;
            this.foliage.material.color.setHex(0x22aa44);
            this.trunk.material.color.setHex(0x5c4033);
        }

        if (props.phase === 'burning') {
             this.foliage.material.color.setHex(0xff4400);
        }
    }

    animate(dt) {
        // subtle wind
        this.foliage.rotation.z = Math.sin(performance.now() / 2000) * 0.05;
    }
}