import styles from './Header.module.css'
import AuthModal from '../auth/AuthModal'
import {AuthContext} from "../auth/UserAuthentication.tsx";
import {Link} from 'react-router'
import {useState, useContext} from "react";
import account from '../../assets/account.png'
export default function Header(){
    const [authModalOpen, setAuthModalOpen] = useState(false)
    const [dropDownOpen, setDropDown] = useState(false)
    const {user, logout} = useContext(AuthContext)
    return (
        <div className={styles.header}>
            <Link to='/' className={styles.headerItem}><h1>ChadTraining.org</h1></Link>
            <Link to="/training" className={styles.headerItem}><h1>Training</h1></Link>
            <Link to="/openings" className={styles.headerItem}><h1>Openings</h1></Link>
            {!user && (
                <button className={[styles.headerItem, styles.navButton].join(' ')} onClick={()=>setAuthModalOpen(true)}>Login</button>
            )}
            {authModalOpen && (
                <AuthModal onClose={() => setAuthModalOpen(false)} />
            )}
            {user && (
                <button className={[styles.accountButton, styles.navButton].join(' ')} onClick={()=>setDropDown(!dropDownOpen)}>
                    <img src={account} alt={'User account icon'}></img>
                    {dropDownOpen && (
                        <div className={styles.dropDownContainer}>
                        <Link to='/settings' className={styles.dropDownItem}>Settings</Link>
                        <button className={styles.dropDownItem} onClick={()=>{logout()}}>Logout</button>
                    </div>)}

                </button>
            )}
        </div>
    )
}