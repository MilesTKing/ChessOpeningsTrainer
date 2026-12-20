import styles from './Header.module.css'
import AuthModal from '../auth/AuthModal'
import {Link} from 'react-router'
import {useState} from "react";
function Header(){
    const [authModalOpen, setAuthModalOpen] = useState(false)
    return (
        <div className={styles.header}>
            <Link to='/' className={styles.headerItem}><h1>ChadTraining.org</h1></Link>
            <Link to="/training" className={styles.headerItem}><h1>Training</h1></Link>
            <Link to="/openings" className={styles.headerItem}><h1>Openings</h1></Link>
            <button className={[styles.headerItem, styles.navButton].join(' ')} onClick={()=>setAuthModalOpen(true)}>Login</button>
            {authModalOpen && (
                <AuthModal onClose={() => setAuthModalOpen(false)} />
            )}
        </div>
    )
}
export default Header