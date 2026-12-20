import {useState} from 'react'
import styles from './Analysis.module.css'
import NodeGraph from './NodeGraph.tsx'
import save from '../../assets/save.png'

export default function Analysis({onPositionSelection, openingPositions}: {onPositionSelection: PositionSelectionHandler, openingPositions: PathNode[]}){
    const [analysisDisplay, setAnalysisDisplay] = useState('nodes')

    function handleNavBarSelection(navSelection: string){
        setAnalysisDisplay(navSelection)
        return
    }

    function setAnalysisBody(){
        switch(analysisDisplay){
            case 'nodes':
                return (
                    <div className={styles.analysisBody}>
                        <NodeGraph openingPositions={openingPositions} onNodeSelection={onPositionSelection}></NodeGraph>
                    </div>
            )
            case 'settings':
                return (<div className={styles.analysisBody}>{`${analysisDisplay} + flip orientation on move`}</div>)
        }
    }
    return (
        <div className={styles.analysis}>
            <h1 className={styles.title}>Opening Path</h1>
            <div className={styles.navBar}>
                <button className={styles.navBarItem} onClick={()=>handleNavBarSelection('nodes')}>Nodes</button>
                <button className={styles.navBarItem} onClick={()=>handleNavBarSelection('settings')}>Settings</button>
            </div>
            {setAnalysisBody()}
            <div className={styles.footer}>
                <button className={styles.footerItem} >
                    <img className={styles.footerImage} src={save} alt={'Save button'}/>
                    Save
                </button>
            </div>
        </div>
    )
}