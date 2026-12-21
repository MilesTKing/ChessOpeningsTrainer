import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import { createBrowserRouter, RouterProvider } from "react-router";
import App from './App.tsx'
import Training from './pages/Training.tsx'
import Openings from './pages/Openings.tsx'
import UserAuthentication from "./components/auth/UserAuthentication.tsx";
import 'normalize.css'
const router = createBrowserRouter([
    {
        path: '/',
        element: <App/>,
    },
    {
        path: 'training',
        element: <Training/>,
    },
    {
        path: 'openings',
        element: <Openings/>,
    },
    {
        path: 'settings',
        element: <App/>
    }
    ]
)
async function bootstrap() {
    const csrfUrl= import.meta.env.OPENINGS_API_BASE_URL + import.meta.env.OPENINGS_API_CSRF
    await fetch(csrfUrl, {
            credentials: "include"
    }
    )

    createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <UserAuthentication>

            <RouterProvider router={router}></RouterProvider>
            </UserAuthentication>
        </StrictMode>,
    )
}
bootstrap()