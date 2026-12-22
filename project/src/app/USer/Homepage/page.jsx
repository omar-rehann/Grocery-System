import Navbarr from "../components/navbar"
import HeroSection from "../components/hero"
import Fetures from "../components/fetures"
import BrowseCategorey from "../components/browse"
import Popularproduct from "../components/popular"
import Services from "../components/services"
import Poster from "../components/poster"
import Footer from "../components/footer"
function Homepage(){
    return(
        <>
        <Navbarr/>
        <HeroSection/>
        <Fetures/>
        <BrowseCategorey/>
        <Popularproduct/>
        <Services/>
        <Poster/>
        <Footer/>
        </>
    )
}
export default Homepage