export default function MatchCard() {
    return(
        <div className="bg-slate-900 round-xl p-4">
            <div className="flex justify-between">
                <h2>The Hundred Women's Compensation</h2>
                <span className="text-green-400">
                Finished
                </span>
            </div>
            <div className="mt-4 space-y-2">
                <div className="flex justify-between">
                    <span>Trent Women</span>
                    <span>142-6</span>
                </div>
              <div className="flex justify-between">
                <span>LONDEN Women</span>
                <span>146-5</span>
              </div>
            </div>
            <p className="text-yellow-500 text-center mt-4">
                Londen Spirit women won by 5 wicket
            </p>
        </div>
    );
}