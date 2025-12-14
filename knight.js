function knightMoves(start, end) {
    const visited = new Set();
    const q = [[start, [start]]];

    while (q.length > 0) {
        const [[x, y], path] = q.shift();

        const curr = `${x}${y}`;

        if (curr === `${end[0]}${end[1]}`) return path;

        if (visited.has(curr)) continue;
        else visited.add(curr);

        if (x > 7 || x < 0 || y > 7 || y < 0) continue;

        const possibleMoves = [
            [x + 2, y + 1],
            [x + 1, y + 2],
            [x - 1, y + 2],
            [x - 2, y + 1],
            [x - 2, y - 1],
            [x - 1, y - 2],
            [x + 1, y - 2],
            [x + 2, y - 1],
        ];

        possibleMoves.forEach(move => q.push([move, [...path, move]]));
    }
}
