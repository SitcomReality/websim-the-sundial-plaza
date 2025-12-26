import { Store } from '../state/Store.js';
import { MOMENTS } from '../data/Moments.js';
import { AudioSystem } from '../core/AudioSystem.js';

export class UIManager {
    constructor() {
        this.container = document.getElementById('time-wheel');
        this.desc = document.getElementById('moment-desc');
        this.buttons = [];
        
        this.buildWheel();
        
        Store.subscribe((state) => this.update(state));
    }

    buildWheel() {
        MOMENTS.forEach((moment, index) => {
            const btn = document.createElement('div');
            btn.className = 'moment-btn';
            btn.innerText = index; // Simple numeric indicator
            btn.onclick = () => {
                AudioSystem.play('shift', 1.0, 0.8 + (index * 0.1)); // Pitch changes with time
                Store.setMoment(index);
            };
            this.container.appendChild(btn);
            this.buttons.push(btn);
        });
    }

    update(state) {
        // Update Buttons
        this.buttons.forEach((btn, idx) => {
            if (idx === state.momentIndex) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update Text
        this.desc.innerHTML = `<strong>${state.moment.name}</strong><br>${state.moment.desc}`;
        this.desc.style.color = '#' + state.moment.color.toString(16).padStart(6, '0');
    }
}