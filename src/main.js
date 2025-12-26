import { GameLoop } from './core/GameLoop.js';
import { Store } from './state/Store.js';
import { SceneManager } from './scene/SceneManager.js';
import { UIManager } from './ui/UIManager.js';
import { AudioSystem } from './core/AudioSystem.js';

// Bootstrap the application
async function init() {
    // 1. Initialize State
    Store.init();

    // 2. Initialize Audio
    AudioSystem.init();

    // 3. Initialize Scene (3D)
    const container = document.getElementById('canvas-container');
    const sceneManager = new SceneManager(container);
    
    // 4. Initialize UI
    const uiManager = new UIManager();

    // 5. Start Loop
    const loop = new GameLoop((dt) => {
        sceneManager.update(dt);
        // UI updates via subscriptions, not loop
    });

    loop.start();
}

init();