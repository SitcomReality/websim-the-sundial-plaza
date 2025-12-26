import * as THREE from 'three';

// A shader that distorts based on "time static"
export const TimeShaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
        time: { value: 0 },
        colorA: { value: new THREE.Color(0x888888) },
        colorB: { value: new THREE.Color(0x00ffff) },
        glitchStrength: { value: 0.0 }
    },
    vertexShader: `
        varying vec2 vUv;
        varying vec3 vPos;
        uniform float time;
        uniform float glitchStrength;
        
        void main() {
            vUv = uv;
            vec3 pos = position;
            
            // Glitch displacement
            if (glitchStrength > 0.5) {
                pos.x += sin(pos.y * 10.0 + time * 5.0) * 0.1 * glitchStrength;
            }
            
            vPos = pos;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
    `,
    fragmentShader: `
        uniform vec3 colorA;
        uniform vec3 colorB;
        uniform float time;
        uniform float glitchStrength;
        varying vec2 vUv;
        
        void main() {
            vec3 finalColor = colorA;
            
            // Scanline effect
            float scan = sin(vUv.y * 50.0 + time * 2.0) * 0.5 + 0.5;
            
            if (glitchStrength > 0.0) {
                finalColor = mix(colorA, colorB, scan * glitchStrength);
            }
            
            gl_FragColor = vec4(finalColor, 1.0);
        }
    `
});