// Yahan baad me real API call laga sakte ho. Abhi local random.
const rnd = () => 1 + Math.floor(Math.random() * 6)
export const rollDice = () => [rnd(), rnd()]
export const randomFace = rnd
