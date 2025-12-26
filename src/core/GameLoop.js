export class GameLoop {
    constructor(updateCallback) {
        this.updateCallback = updateCallback;
        this.isRunning = false;
        this.lastTime = 0;
        this.rafId = null;
        this._animate = this._animate.bind(this);
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        this.rafId = requestAnimationFrame(this._animate);
    }

    stop() {
        this.isRunning = false;
        cancelAnimationFrame(this.rafId);
    }

    _animate(time) {
        if (!this.isRunning) return;
        const dt = (time - this.lastTime) / 1000;
        this.lastTime = time;
        
        this.updateCallback(dt);
        
        this.rafId = requestAnimationFrame(this._animate);
    }
}