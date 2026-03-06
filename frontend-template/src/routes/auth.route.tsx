import RootLayout from "@app/layouts/layout";
import { lazy } from "react"
import { Routes, Route } from "react-router"

const LoginPage = lazy(() => import("@pages/auth/login/page"));

const AuthRoutes = () => {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route path="/auth/login" element={<LoginPage />} />
                <Route path="/auth/signup" element={<p>Sign Up</p>} />
                <Route path="/auth/forgot-password" element={<p>Forgot Password</p>} />
            </Route>
        </Routes>
    )
}

export default AuthRoutes