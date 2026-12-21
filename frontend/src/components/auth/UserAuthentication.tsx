import {useState, createContext} from "react";
type AuthContextValue = {
    user: string | undefined;
    setCurrentUser: (user: string | undefined) => void;
};

export const AuthContext = createContext<AuthContextValue>({user: undefined,setCurrentUser: () => {} });
export default function UserAuthentication({children}: {children: React.ReactNode}) {
    const [user, setUser] = useState<string | undefined>(undefined)

    function setCurrentUser(user: string | undefined) {
        if (user) {
            setUser(user)
        }
    }
    return (
        <AuthContext.Provider value={{user, setCurrentUser}}>
            {children}
        </AuthContext.Provider>
    )
}