export const MOMENTS = [
    { id: 0, name: "Genesis", color: 0x88ffff, desc: "The pristine beginning." },
    { id: 1, name: "Foundation", color: 0xdddddd, desc: "Structures rise from the earth." },
    { id: 2, name: "Golden Age", color: 0xffaa00, desc: "The empire at its peak." },
    { id: 3, name: "The Fracture", color: 0xff0055, desc: "Chaos enters the timeline." },
    { id: 4, name: "Ruins", color: 0x556655, desc: "Nature reclaims the stone." },
    { id: 5, name: "Void", color: 0x220044, desc: "The end of causality." }
];

export const INITIAL_OBJECT_STATES = {
    sundial: {
        0: { phase: 'unformed', broken: false },
        1: { phase: 'building', broken: false },
        2: { phase: 'complete', broken: false },
        3: { phase: 'complete', broken: true },
        4: { phase: 'mossy', broken: true },
        5: { phase: 'floating', broken: true }
    },
    tree: {
        0: { phase: 'seed', health: 100 },
        1: { phase: 'sapling', health: 100 },
        2: { phase: 'blooming', health: 100 },
        3: { phase: 'burning', health: 50 },
        4: { phase: 'dead', health: 0 },
        5: { phase: 'ghost', health: 100 }
    },
    pool: {
        0: { phase: 'dry', pollution: 0 },
        1: { phase: 'water', pollution: 0 },
        2: { phase: 'water', pollution: 0 },
        3: { phase: 'tainted', pollution: 50 },
        4: { phase: 'swamp', pollution: 100 },
        5: { phase: 'void_fluid', pollution: 100 }
    }
};