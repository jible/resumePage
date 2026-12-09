// The bridge's position. Its towers share its animation phase so they appear
// exactly on the frames where the bridge faces the camera.
const GGB = [58, 90];

export const islandElementsInfo = [
    // Landmarks
    ['salesForce', 33, 55], 
    ['coitTower', 80, 50], 
    ['transAmerica', 55, 55], 
    ['palaceArts', 70, 30],
    ['lightHouse', 8, 13], 
    ['sutroTower', 25, 35],
    ['ggb', ...GGB],
    // Spaced along the bridge's span. On frame 1 the island has turned ~100deg and the
    // east tower is nearer the camera; on frame 5 the west one is. If you move them,
    // keep A on the tower that is in front on frame 1.
    ['ggbTowerB', 52, 91, { phaseFrom: GGB }],
    ['ggbTowerA', 64, 89, { phaseFrom: GGB }],
    // ['bofa', 45, 60],

    // Buildings
    ['building4', 35, 70], 
    // ['buildboard', 15, 70],
    // Houses
    ['houses0', 50, 38], 
    ['houses1', 55, 38],  
    ['houses2', 55, 42],
    ['houses3', 60, 42], 

    // Trees
    ['trees0', 45, 48], 
    ['trees2', 43, 48], 
    ['trees2', 42, 48], 
    ['trees0', 41, 44], 
    ['trees2', 44, 40], 
    ['trees2', 85, 78], 
    ['trees0', 77, 70], 
    ['trees2', 79, 76], 
    ['trees0', 77, 70], 
    ['trees2', 68, 75], 
    ['trees0', 70, 70], 
    ['trees2', 75, 75], 
    ['trees0', 82, 72],
    ['trees1', 40, 28], 
    ['trees1', 43, 28], 
    ['trees1', 42, 25], 
    ['trees1', 80, 80], 
    // ['trees1', 65, 80],
    ['trees0', 64, 52],
    ['trees0', 25, 51],
    ['trees0', 43, 83],
    // ['trees2', 66, 83],
    ['trees0', 80, 34],
    ['trees1', 25, 20],
    ['trees0', 11, 43],
    ['trees2', 12, 35],
    ['trees1', 84, 64],

    ['trees2', 74, 24],
    ['trees0', 63, 60],
    ['trees1', 78, 45],
    ['trees2', 21, 74],
    ['trees0', 34, 21],
    ['trees1', 72, 39],
    ['trees0', 87, 43],
    ['trees2', 28, 62],
    ['trees1', 61, 34],
    ['trees0', 14, 78],

    // Buoys
    ['buoy', 90, 90], 
    ['buoy', 55, 75]
];

export const CloudFrequency = 75;



