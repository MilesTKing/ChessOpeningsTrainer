type NextPositions = Map<string,PathNode>

interface PathNode {
    fen: string;
    id: number;
    san: string | undefined;
    nextPositions: NextPositions;
}

interface PathMessage {
    "name": string
    "positions": string //'pos':SerializedPathNode[] if I flatten the openings to save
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