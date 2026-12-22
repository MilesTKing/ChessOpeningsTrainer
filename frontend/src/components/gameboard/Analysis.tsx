import {useContext, useState} from 'react'
import styles from './Analysis.module.css'
import NodeGraph from './NodeGraph.tsx'
import save from '../../assets/save.png'
import {AuthContext} from "../auth/UserAuthentication.tsx";
import {getCookie} from '../../utils/cookies.ts'

export default function Analysis({onPositionSelection, openingPositions}: {
    onPositionSelection: PositionSelectionHandler,
    openingPositions: PathNode[]
}) {
    const [analysisDisplay, setAnalysisDisplay] = useState('nodes')
    const {user} = useContext(AuthContext)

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
            </div>
        </div>
    )
}