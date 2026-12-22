import React, {SetStateAction, useContext, useState} from 'react'
import styles from './Analysis.module.css'
import NodeGraph from './NodeGraph.tsx'
import save from '../../assets/save.png'
import customize_openings from '../../assets/customize_opening.png'

export default function Analysis({onPositionSelection, openingPositions, setOpeningPositions, saveOpeningPath}: {
    onPositionSelection: PositionSelectionHandler,
    openingPositions: PathNode[],
    setOpeningPosition:  React.Dispatch<React.SetStateAction<Map<number, PathNode>>>,
    saveOpeningPath: (pathName:string,openingPath: PathNode[])=>Promise<boolean>
}) {
    const [analysisDisplay, setAnalysisDisplay] = useState('nodes')

    function handleNavBarSelection(navSelection: string) {
        setAnalysisDisplay(navSelection)
        return
    }

    function setAnalysisBody() {
        switch (analysisDisplay) {
            case 'nodes':
                return (
                    <div className={styles.analysisBody}>
                        <NodeGraph openingPositions={openingPositions}
                                   onNodeSelection={onPositionSelection}></NodeGraph>
                    </div>
                )
            case 'settings':
                return (<div className={styles.analysisBody}>{`${analysisDisplay} + flip orientation on move`}</div>)
        }
    }

    function validateSave(saveStatus: boolean) {
        if (saveStatus) {
            alert('Saved successfully.')
            return
        }
        alert('Save failed.')
    }

    return (
        <div className={styles.analysis}>
            <h1 className={styles.title}>Opening Path</h1>
            <div className={styles.navBar}>
                <button className={styles.navBarItem} onClick={() => handleNavBarSelection('nodes')}>Nodes</button>
                <button className={styles.navBarItem} onClick={() => handleNavBarSelection('settings')}>Settings
                </button>
            </div>
            {setAnalysisBody()}
            <div className={styles.footer}>
                <button className={styles.footerItem} onClick={() => {
                    const openingName = prompt("What's the name of the opening?")
                    if (!openingName) {
                        return
                    }
                    saveOpeningPath(openingName, openingPositions).then((value) => validateSave(value), () => alert('upload failed'))
                }
                }>
                    <img className={styles.footerImage} src={save} alt={'Save button'}/>
                    Save
                </button>
                <button className={styles.footerItem} onClick={() => {

                }}>
                    <img className={styles.footerImage} src={customize_openings} alt={'Save button'}/>
                    Edit Opening
                </button>
            </div>
        </div>
    )
}