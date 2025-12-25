interface data {
    rank: string,
    points?: string,
    rankType: string
}

type props = {
    rankData: data,
    children: React.ReactNode
}

export default function SeasonRank(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-semibold text-xl uppercase">Current season rank</h1>
            <div className="flex gap-0.5 h-full font-display tracking-[15%]">
                <div className="flex gap-0.5 justify-center h-full rounded-l-[10px] p-4 bg-white/3 backdrop-blur-2xl">
                    {prop.children}
                </div>
                <div className="flex flex-col gap-0.5 h-full">
                    <div className="flex flex-col justify-center items-center rounded-tr-[10px] bg-white/3 backdrop-blur-2xl w-full h-full p-2">
                        <span className="text-4xl font-medium">{prop.rankData.rank}</span>
                        <span className={`text-[15px] font-normal ${prop.rankData.points != null ? "block" : "hidden"}`}>{prop.rankData.points}</span>
                    </div>
                    <button className="flex justify-center rounded-br-[10px] bg-white/3 backdrop-blur-2xl w-full cursor-pointer">
                        <span className="text-[15px] font-normal uppercase text-neutral-500 w-full text-center pl-4 pr-4">{prop.rankData.rankType}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}