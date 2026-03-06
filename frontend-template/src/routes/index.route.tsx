import { Route, Routes, BrowserRouter } from "react-router";
import AuthRoutes from "./auth.route";
import ProfileRoutes from "./profile.route";
import { lazy } from "react";
import RootLayout from "@app/layouts/layout";

const DashboardPage = lazy(() => import("../app/pages/dashboard/page"));
const ProductPage = lazy(() => import("../app/pages/dashboard/Product"));
const BlogPage = lazy(() => import("../app/pages/dashboard/Blog"));
const ContactUsPage = lazy(() => import("../app/pages/dashboard/ContactUs"))
const AboutUsPage = lazy(() => import("../app/pages/dashboard/AboutUs"))
const AirpodPage = lazy(() => import("../app/pages/dashboard/Airpods"))
const AirtagPage = lazy(() => import("../app/pages/dashboard/Airtag"))
const ApplePage = lazy(() => import("../app/pages/dashboard/AppleWatch"))
const CartPage = lazy(() => import("../app/pages/dashboard/CartPage"))


const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* public routes */}
                <Route element={<RootLayout />}>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/product" element={<ProductPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/about" element={<AboutUsPage />} />
                    <Route path="/contact" element={<ContactUsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/airpod" element={<AirpodPage />} />
                    <Route path="/airtag" element={<AirtagPage />} />
                    <Route path="/apple" element={<ApplePage />} />
                </Route>
            </Routes>



            {/* auth routes */}
            <AuthRoutes />

            {/* protected routes */}
            <ProfileRoutes />
        </BrowserRouter >
    )
}

export default Router;