import * as THREE from 'three';
import { Sundial } from './Sundial.js';
import { Tree } from './Tree.js';
import { Pool } from './Pool.js';
import { Store } from '../state/Store.js';

export class ObjectFactory {
    constructor(scene) {
        this.group = new THREE.Group();
        scene.add(this.group);
        
        this.entities = {
            sundial: new Sundial(),
            tree: new Tree(),
            pool: new Pool()
        };

        // Add meshes to scene group
        Object.values(this.entities).forEach(e => this.group.add(e.mesh));
    }

    getMeshList() {
        return this.group.children;
    }

    update(state) {
        Object.keys(this.entities).forEach(key => {
            const entState = state.objects[key][state.momentIndex];
            this.entities[key].updateState(entState, state.momentIndex);
        });
    }

    animate(dt) {
        Object.values(this.entities).forEach(e => e.animate(dt));
    }

    handleInteraction(id) {
        // Define simple interaction logic toggles here
        // In a bigger app, this would be in the entity class
        
        const state = Store.getState();
        const objState = state.objects[id][state.momentIndex];

        // Logic router
        if (id === 'sundial') {
            const isBroken = objState.broken;
            // Toggle broken status
            Store.modifyObject(id, { broken: !isBroken });
        } else if (id === 'tree') {
            if (objState.health > 0) {
                Store.modifyObject(id, { health: 0 }); // Kill it
            } else {
                Store.modifyObject(id, { health: 100 }); // Revive it
            }
        } else if (id === 'pool') {
            const newPollution = objState.pollution === 0 ? 100 : 0;
            Store.modifyObject(id, { pollution: newPollution });
        }
    }
}