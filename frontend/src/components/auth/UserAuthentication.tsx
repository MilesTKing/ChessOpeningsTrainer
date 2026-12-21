import {useState, createContext} from "react";
type AuthContextValue = {
    user: string | undefined;
    setCurrentUser: (user: string | undefined) => void;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextValue>({user: undefined,setCurrentUser: () => {}, logout: () => {}});
export default function UserAuthentication({children}: {children: React.ReactNode}) {
    const [user, setUser] = useState<string | undefined>(undefined)

    function setCurrentUser(user: string | undefined) {
        if (user) {
            setUser(user)
        }
    }
    function logout() {
        setUser(undefined);
    }
    return (
        <AuthContext.Provider value={{user, setCurrentUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
}