import Navbar  from "../components/Navbar"
import Tabs from "../components/Tabs";
import LiveNow from "../components/LiveNow";
import UpcomingCard from "../components/UpcomingCard";
import MatchCard from "../components/MatchCard";
import BottomNavbar from "../components/BottomNavbar";
import Formik from "../components/Formik";
export default function Home() { 
    return(
        <div className="bg-slate-900 min-h-screen text-white">  
        <Navbar/>
        <Tabs/>
        <LiveNow/>
        <UpcomingCard />
        <MatchCard />
        <BottomNavbar />
        </div>
    );
};