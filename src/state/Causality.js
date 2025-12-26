// Defines how changes propagate forward
export const applyCausality = (state, objectId, momentIdx, newProps) => {
    const newState = JSON.parse(JSON.stringify(state)); // Deep copy simple structure
    const totalMoments = 6;

    // Apply change to current moment
    newState[objectId][momentIdx] = { ...newState[objectId][momentIdx], ...newProps };

    // Forward Propagation Logic
    for (let i = momentIdx + 1; i < totalMoments; i++) {
        // Example: If an object becomes broken, it stays broken
        if (newProps.broken === true) {
            newState[objectId][i].broken = true;
            // Visual flair: propagate damaged phases if generic
            if (newState[objectId][i].phase === 'complete') {
                newState[objectId][i].phase = 'damaged';
            }
        }

        // Example: If tree dies, it stays dead until Void
        if (objectId === 'tree' && newProps.health === 0 && i < 5) {
             newState[objectId][i].phase = 'dead';
             newState[objectId][i].health = 0;
        }
    }
    
    return newState;
};