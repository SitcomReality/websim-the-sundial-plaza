export class AudioSystem {
    static ctx = null;
    static buffers = {};

    static async init() {
        window.addEventListener('click', () => {
            if (!this.ctx) {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
                this.load('shift', './time_shift.mp3');
                this.load('ambient', './ambient_loop.mp3').then(() => this.playLoop('ambient', 0.3));
            }
            if (this.ctx.state === 'suspended') this.ctx.resume();
        }, { once: true });
    }

    static async load(key, url) {
        if (!this.ctx) return;
        try {
            const resp = await fetch(url);
            const arrayBuffer = await resp.arrayBuffer();
            this.buffers[key] = await this.ctx.decodeAudioData(arrayBuffer);
        } catch (e) {
            console.error('Audio load error', e);
        }
    }

    static play(key, vol = 1.0, pitch = 1.0) {
        if (!this.ctx || !this.buffers[key]) return;
        const src = this.ctx.createBufferSource();
        src.buffer = this.buffers[key];
        
        const gain = this.ctx.createGain();
        gain.gain.value = vol;

        src.playbackRate.value = pitch;
        src.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(0);
    }

    static playLoop(key, vol = 0.5) {
        if (!this.ctx || !this.buffers[key]) return;
        const src = this.ctx.createBufferSource();
        src.buffer = this.buffers[key];
        src.loop = true;
        
        const gain = this.ctx.createGain();
        gain.gain.value = vol;

        src.connect(gain);
        gain.connect(this.ctx.destination);
        src.start(0);
    }
}