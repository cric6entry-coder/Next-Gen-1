export default function UpcomingCard () {
    return(
        <div className="bg-slate-800 rounded-x-l p-4">
        <div className="flex justify-between">

        <h2 className="font-semibold">
        The Hundred Women's Competion-2026
        </h2>
         <span className="text-yellow-400">
            Upcoming
         </span>
        </div>
        <div className=" flex justify-between items-center mt-6">
        <div>Southern Brave</div>
        <div className="font-bold">VS</div>
        <div>MI London</div>
        </div>
        <p className="mt-5 text-gray-400">
            Today 7:30 PM 
        </p>

        </div>
    );
}