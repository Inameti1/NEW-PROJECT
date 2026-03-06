import Header from "@app/pages/dashboard/Header"
import NavBar from "@app/pages/dashboard/Nav"
import BodyOne from "@app/pages/dashboard/BodyOne"
import BodyTwo from "@app/pages/dashboard/BodyTwo"
import BodyThree from "./BodyThree"
import BodyFour from "./BodyFour"
import BodyFive from "./BodyFive"
import BodySix from "./BodySix"
import BodySeven from "./BodySeven"
import Subscribe from "./Subscribe"
import Footer from "@app/pages/dashboard/Footer"

function DashboardPage(){

    return (
        <>
         <NavBar />
         <Header />
         <BodyOne />
         <BodyTwo />
         <BodyThree />
         <BodyFour />
         <BodyFive />
         <BodySix />
         <BodySeven />
         <Subscribe />
         <Footer />
        </>
    )
}

export default DashboardPage;