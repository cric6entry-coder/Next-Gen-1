export default function LiveNow () {
    return(
        <div className="bg-gray-900 rounded-xl p-4">
            <div className="flex justify-between">
                <div className="text-white text-xl font-semibold">
                 Live Now 
                </div>
            <button className="text-blue-400 font-medium hover:text-blue-300">
                See All
            </button>
                </div>

            <div className="flex items-center justify-center h-20">
             <p className="text-gray-400 text-center text-lg leading-[0.8]">
                <h1>No Match is live currently,</h1>
                <br/>
                <h2>Explore Our App</h2>
             </p>
            </div>
        </div>
    );
};