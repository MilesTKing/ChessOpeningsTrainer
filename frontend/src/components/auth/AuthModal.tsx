import styles from './AuthModal.module.css'
import {useState} from 'react'
import {getCookie} from '../../utils/cookies.ts'

export default function AuthModal({onClose}: { onClose: () => void }) {
    const [isLogin, setIsLogin] = useState(true)

    async function loginUser(e: React.SubmitEvent) {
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
            onClose()
        }

    }

    async function registerUser(e: React.SubmitEvent) {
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
                    <form className={styles.authForm} onSubmit={isLogin ? loginUser : registerUser}>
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