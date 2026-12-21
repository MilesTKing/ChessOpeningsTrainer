import styles from './AuthModal.module.css'
import {useState, useContext} from 'react'
import {getCookie} from '../../utils/cookies.ts'
import {AuthContext} from "./UserAuthentication.tsx";
export default function AuthModal({onClose}: { onClose: () => void }) {
    const [isLogin, setIsLogin] = useState(true)
    const {setCurrentUser} = useContext(AuthContext)
    async function login(e: React.SubmitEvent) {
        e.preventDefault()
        const formData = new FormData(e.target)
        const login_URL = import.meta.env.VITE_OPENINGS_API_BASE_URL + import.meta.env.VITE_OPENINGS_API_LOGIN
        const csrftoken = getCookie('csrftoken')
        const response = await fetch(login_URL, {
            method: 'POST',
            body: formData,
            headers: {
                "X-CSRFToken": csrftoken || "",
            },
            credentials: 'include',
        })
        if (response.ok) {
            const email = formData.get('email')
            if (typeof email !== 'string' || email === '') {
                throw new Error('Account error. Please tell the developer they are fat and need to fix this.')
            }
            setCurrentUser(email)
            onClose()
        }
    }
    async function register(e: React.SubmitEvent) {
        e.preventDefault()
        const formData = new FormData(e.target)
        const register_URL = import.meta.env.VITE_OPENINGS_API_BASE_URL + import.meta.env.VITE_OPENINGS_API_REGISTER
        const csrftoken = getCookie('csrftoken')

        const response = await fetch(register_URL, {
            method: 'POST',
            body: formData,
            headers: {
                "X-CSRFToken": csrftoken || "",
            },
            credentials: 'include'
        })
        if (response.ok) {
            onClose()
        }
    }

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.container} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <button className={styles.authClose} onClick={onClose}>X</button>
                    <h1 className={styles.authTitle}>{isLogin ? 'Log in' : 'Sign Up'}</h1>
                    <div className={styles.authMethodSelector}>
                        {isLogin &&
                            (<div>Don't have an account?
                                <button onClick={() => setIsLogin(false)}>Sign Up!</button>
                            </div>)}
                        {!isLogin &&
                            <div>Already have an account?
                                <button onClick={() => setIsLogin(true)}>Log in!</button>
                            </div>}

                    </div>
                </div>
                    <form className={styles.authForm} onSubmit={isLogin ? login : register}>
                        <div className={styles.authInfo}>
                            <label htmlFor="email">Email</label>
                            <input name={'email'} type={'email'}></input>
                        </div>
                        <div className={styles.authInfo}>
                            <label htmlFor="password">Password</label>
                            <input name={'password'} type={'password'}></input>
                        </div>
                        <input type={'submit'} value={'Submit'}></input>
                    </form>

            </div>
        </div>
    )
}