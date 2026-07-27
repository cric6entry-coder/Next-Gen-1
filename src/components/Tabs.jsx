export default function Tabs() {
    return(
        <div className="bg-blue-900 flex justify-around text-300">
            <button className= " text-white hover:text-blue-300">
                Home
            </button>
            <button className= "text-white hover:text-blue-300"> Live</button>
            <button className= "text-white hover:text-blue-300"> Upcoming</button>
            <button className= "text-white hover:text-blue-300"> Recent</button>
        </div>
    )
}