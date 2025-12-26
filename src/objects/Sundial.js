import * as THREE from 'three';
import { TimeShaderMaterial } from '../materials/TimeShader.js';

export class Sundial {
    constructor() {
        this.mesh = new THREE.Group();
        this.mesh.userData.interactionId = 'sundial';

        // Base
        const geoBase = new THREE.CylinderGeometry(2, 2.2, 0.5, 8);
        const matBase = new THREE.MeshStandardMaterial({ 
            color: 0x888888, 
            roughness: 0.8,
            map: new THREE.TextureLoader().load('./stone_texture.png')
        });
        this.base = new THREE.Mesh(geoBase, matBase);
        this.mesh.add(this.base);

        // Gnomon (The blade)
        const geoGnomon = new THREE.BoxGeometry(0.2, 2, 1);
        const matGnomon = new THREE.MeshStandardMaterial({ color: 0xccaa00, metalness: 0.8 });
        this.gnomon = new THREE.Mesh(geoGnomon, matGnomon);
        this.gnomon.position.y = 1;
        this.base.add(this.gnomon);
        
        // Ghost Material for broken states
        this.glitchMat = TimeShaderMaterial.clone();

        this.originalY = 0;
    }

    updateState(props, momentIndex) {
        // Shape shifting based on props
        
        if (props.phase === 'unformed') {
            this.mesh.visible = false;
        } else {
            this.mesh.visible = true;
        }

        if (props.broken) {
            this.gnomon.rotation.z = Math.PI / 4;
            this.base.material = this.glitchMat;
            this.glitchMat.uniforms.glitchStrength.value = 0.8;
            this.glitchMat.uniforms.colorA.value.setHex(0x555555);
        } else {
            this.gnomon.rotation.z = 0;
            // Reset material logic would require storing original material reference more cleanly
            // Simplified:
            this.glitchMat.uniforms.glitchStrength.value = 0.0;
            this.base.material = this.glitchMat; 
            this.glitchMat.uniforms.colorA.value.setHex(0x888888);
        }

        if (props.phase === 'floating') {
            this.isFloating = true;
        } else {
            this.isFloating = false;
            this.mesh.position.y = 0;
        }
    }

    animate(dt) {
        this.glitchMat.uniforms.time.value += dt;
        
        if (this.isFloating) {
            this.mesh.position.y = Math.sin(performance.now() / 1000) * 0.5 + 1;
            this.mesh.rotation.y += dt * 0.2;
        }
    }
}