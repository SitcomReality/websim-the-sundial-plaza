import { MOMENTS, INITIAL_OBJECT_STATES } from '../data/Moments.js';
import { applyCausality } from './Causality.js';

class StateStore {
    constructor() {
        this.listeners = [];
        this.currentMomentIndex = 2; // Start in Golden Age
        this.objectData = JSON.parse(JSON.stringify(INITIAL_OBJECT_STATES));
    }

    init() {
        this.notify();
    }

    subscribe(callback) {
        this.listeners.push(callback);
        callback(this.getState()); // Immediate trigger
        return () => this.listeners = this.listeners.filter(cb => cb !== callback);
    }

    notify() {
        const state = this.getState();
        this.listeners.forEach(cb => cb(state));
    }

    getState() {
        return {
            momentIndex: this.currentMomentIndex,
            moment: MOMENTS[this.currentMomentIndex],
            objects: this.objectData
        };
    }

    setMoment(index) {
        if (index < 0 || index >= MOMENTS.length) return;
        this.currentMomentIndex = index;
        this.notify();
    }

    // Interaction Action
    modifyObject(objectId, props) {
        // Calculate causality
        this.objectData = applyCausality(
            this.objectData, 
            objectId, 
            this.currentMomentIndex, 
            props
        );
        this.notify();
    }
}

export const Store = new StateStore();