export const getNextSet = (CurrentSet, AllResonators) => {
    // starting the game
    if (CurrentSet.length === 0) {
        return [...AllResonators]
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);
    }

    // Filter out available new resonators
    const availableResonators = AllResonators.filter(
        (res) => !CurrentSet.some(current => current.id === res.id)
    );

    // Pick 3 from the current set
    const kept = [...CurrentSet].sort(() => 0.5 - Math.random()).slice(0, 3);

    // Pick a newcomer
    const newResonator = availableResonators[Math.floor(Math.random() * availableResonators.length)];

    
    return [...kept, newResonator].sort(() => 0.5 - Math.random());
}