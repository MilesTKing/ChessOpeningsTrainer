type NextPositions = Map<string,PathNode>

interface PathNode {
    fen: string;
    id: number;
    san: string | undefined;
    nextPositions: NextPositions;
}

interface PathMessage {
    "name": string
    "positions": SerializedPathNode[]
}

interface SerializedPathNode {
    fen: string;
    id: number;
    san: string | undefined;
    nextPositions: SerializedPathNodeMove[]
}

interface SerializedPathNodeMove {
    id: number;
    move: string;
}

type PositionSelectionHandler = (id: number) => void;