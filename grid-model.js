const emojiValueDict = {'🦦':1, '⚽':2, '🎀':3, '🐅':4, '⭐':5, '🦉':6, '❤️':7, '🐬':8, '🐊':9};
const emojiList = ['🦦', '⚽', '🎀', '🐅', '⭐', '🦉', '❤️', '🐬', '🐊'];

let gridSize = 0
let gridModel = [];

function generateInitialGrid(grid_size) {
    gridSize = parseInt(grid_size);

    const cellsToFill = Math.floor(gridSize * gridSize / 3);

    let valid = false;

    // generate complete model before validation to reduce amount of expensive tripple loops
    while (!valid) {
        gridModel = Array(gridSize * gridSize);
        // sacrificial array holds each gridModel index once for removal by splice
        let modelLamb = Array(gridSize * gridSize).fill().map((element, index) => index);

        for (let i = 0; i < cellsToFill; ++i) {
            let randomPosition = Math.floor((Math.random() * modelLamb.length));
            let modelIndex = modelLamb.splice(randomPosition, 1);
            let emojiIndex = Math.floor((Math.random() * gridSize));

            gridModel[modelIndex] = emojiList[emojiIndex];
        }

        valid = validateModel(gridSize);
    }
}

function validateModel() {
    // rows
    for (let y = 0; y < gridSize; ++y)
        for (let x = y * gridSize; x < (y + 1) * gridSize - 1; ++x)
            for (let x2 = x + 1; x2 < (y + 1) * gridSize; ++x2)
                if (gridModel[x] && gridModel[x2] && gridModel[x] == gridModel[x2]) return false;

    // cols
    for (let x = 0; x < gridSize; ++x)
        for (let y = x; y < gridSize * gridSize; y += gridSize)
            for (let y2 = y + gridSize; y2 < gridSize * gridSize; y2 += gridSize)
                if (gridModel[y] && gridModel[y2] && gridModel[y] == gridModel[y2]) return false;

    // sub squares
    const baseIndices = {4: [0, 2, 8, 10], 6: [0, 3, 18, 21], 9: [0, 3, 6, 27, 30, 33, 54, 57, 60]};
    const indexOffsets = {4: [0, 1, 4, 5], 6: [0, 1, 2, 6, 7, 8, 12, 13, 14], 9: [0, 1, 2, 9, 10, 11, 18, 19, 20]};

    for (const baseIndex of baseIndices[gridSize])
        for (let i = 0; i < indexOffsets[gridSize].length; ++i)
            for (let k = i + 1; k < indexOffsets[gridSize].length; ++k) {
                let sq1 = gridModel[baseIndex + indexOffsets[gridSize][i]];
                let sq2 = gridModel[baseIndex + indexOffsets[gridSize][k]];
    
                if (sq1 && sq2 && sq1 == sq2) return false;
            }

    return true;
}

function checkSolution() {
    const targetValue = (1 + gridSize) * (gridSize / 2);

    // cols & rows
    for (let i = 0; i < gridSize; ++i) {
        let colSum = 0;
        let rowSum = 0;

        for (let k = 0; k < gridSize; ++k) {
            let sqC = gridModel[i + (k * gridSize)];
            let sqR = gridModel[k + (i * gridSize)];

            if (!(sqC && sqR)) return false;
            
            colSum += emojiValueDict[sqC];
            rowSum += emojiValueDict[sqR];
        }

        if (colSum != targetValue) return false;
        if (rowSum != targetValue) return false;
    }

    // sub squares

    return true;
}