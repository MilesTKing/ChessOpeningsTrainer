import {Chessboard, ChessboardOptions, PieceDropHandlerArgs} from 'react-chessboard';
import Header from '../components/nav/Header.tsx'
import Analysis from '../components/gameboard/Analysis.tsx'
import pageStyles from './Page.module.css'
import styles from './Openings.module.css'
import {Chess} from 'chess.js'
import {useContext, useState} from 'react'
import {getCookie} from "../utils/cookies.ts";
import {AuthContext} from "../components/auth/UserAuthentication.tsx";


function Openings() {
    const logicBoard = new Chess()
    const [boardPosition, setBoardPosition] = useState(logicBoard.fen())
    const [nextNodeId, setNextNodeId] = useState(0)
    const [activePosition, setActivePosition] = useState<PathNode>({
        id: -1,
        fen: logicBoard.fen(),
        san: undefined,
        nextPositions: new Map<string, PathNode>()
    })
    const [positionMap, setPositionMap] = useState<Map<number, PathNode>>(new Map([[nextNodeId, activePosition]]))
    const [positionsArray, setPositionsArray] = useState<PathNode[]>([])
    const {user} = useContext(AuthContext)
    logicBoard.load(boardPosition)

    const graphicChessboardOptions: ChessboardOptions = {
        position: boardPosition,
        allowDrawingArrows: true,
        clearArrowsOnClick: true,
        onPieceDrop: addNextMove,
        boardStyle: {
            display: "grid",
            overflow: "hidden",
            width: '92vh',
            height: '100%',
            position: 'relative',
        }
    };

    function addNextMove(e: PieceDropHandlerArgs) {
        try {
            if (!e.targetSquare){
                return false
            }
            const move = logicBoard.move({from: e.sourceSquare, to: e.targetSquare});
            const fen = logicBoard.fen()
            const existingPosition: PathNode | undefined= positionsArray.find((position: PathNode) => position.fen === fen);
            if (existingPosition) {
                setActivePosition(existingPosition)
                setBoardPosition(existingPosition.fen)
                console.log('existing position found')
                return false
            }
            setBoardPosition(logicBoard.fen())
            const movePosition: PathNode = {id: nextNodeId, san: move.san,  fen: logicBoard.fen(), nextPositions: new Map()}
            setPositionMap(positionMap.set(nextNodeId, movePosition))
            activePosition.nextPositions.set(move.san, movePosition)
            setPositionsArray(positionsArray.concat([movePosition]))
            setNextNodeId(nextNodeId+1)
            setActivePosition(movePosition)
            return true

        } catch (e) {
            console.error('move error');
            return false
        }
    }

    function positionSelectionHandler(id: number) {
        const position = positionMap.get(id)
        if (position) {
            setActivePosition(position)
            setBoardPosition(position.fen)
            console.log(`set position, id: ${id}, fen: ${position.fen}`)
        } else {
            throw new Error("No position matches given id.")
        }
    }
    async function saveOpeningPath(pathName: string, openingPath: PathNode[]) {
        const nodeList = JSON.stringify(openingPath)
        const nodePath: PathMessage = {"name": pathName, "positions": nodeList}
        const openings_api_url = import.meta.env.VITE_API_BASE_URL + import.meta.env.VITE_API_OPENINGS
        const pathMessage = JSON.stringify(nodePath)
        const csrf = getCookie('csrftoken')
        if (!user){
            alert('You must be logged in to save.')
            return false
        }
        const response = await fetch(openings_api_url, {
            method: "POST",
            body: pathMessage,
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": csrf || "",
            },
            credentials: "include"
        });

        if (!response.ok) {
            console.log("Api upload failed.")
            return false
        }
        const json = await response.json()
        if (!json) {
            console.log("Json response error.")
            return false
        }
        console.log(json)
        return true
    }

    return (
        <div className={pageStyles.page}>
            <Header></Header>
            <section className={styles.gameBoard}>
                <Chessboard options={graphicChessboardOptions}/>
                <Analysis onPositionSelection={positionSelectionHandler} openingPositions={positionsArray} setOpeningPosition={setPositionMap} saveOpeningPath={saveOpeningPath}/>
            </section>
        </div>
    )
}

export default Openings