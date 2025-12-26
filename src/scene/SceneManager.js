import * as THREE from 'three';
import { Store } from '../state/Store.js';
import { Lighting } from './Lighting.js';
import { ObjectFactory } from '../objects/ObjectFactory.js';
import { AudioSystem } from '../core/AudioSystem.js';

export class SceneManager {
    constructor(container) {
        this.container = container;
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x000000, 0.02);
        
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
        this.camera.position.set(0, 5, 10);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);

        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();

        this.lighting = new Lighting(this.scene);
        this.objects = new ObjectFactory(this.scene);

        this.setupInteraction();
        this.setupResize();

        // Subscribe to state changes
        Store.subscribe((state) => {
            this.handleStateChange(state);
        });
    }

    handleStateChange(state) {
        // Update environment color based on moment
        const color = new THREE.Color(state.moment.color);
        this.scene.background = new THREE.Color(0x111111).lerp(color, 0.1);
        this.scene.fog.color.copy(this.scene.background);
        
        this.lighting.update(state);
        this.objects.update(state);
    }

    setupInteraction() {
        window.addEventListener('pointerdown', (event) => {
            // Normalize coordinates
            this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

            this.raycaster.setFromCamera(this.pointer, this.camera);

            // Get interactables from ObjectFactory
            const intersectable = this.objects.getMeshList();
            const intersects = this.raycaster.intersectObjects(intersectable, true);

            if (intersects.length > 0) {
                // Find parent object wrapper
                let obj = intersects[0].object;
                while (obj && !obj.userData.interactionId) {
                    obj = obj.parent;
                }
                
                if (obj && obj.userData.interactionId) {
                   this.objects.handleInteraction(obj.userData.interactionId);
                   AudioSystem.play('shift', 0.5, 1.5); // High pitch click
                }
            }
        });
    }

    setupResize() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    update(dt) {
        this.objects.animate(dt);
        this.renderer.render(this.scene, this.camera);
    }
}