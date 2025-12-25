import Stats from "@/app/components/ui/stats.component";
import { randomBytes } from "crypto";
import Image  from "next/image";

interface StatsData {
    gameIs: string;
    percentage: number;
    characterId: string;
}

type props = {
    gameId: string,
    stats: StatsData[]
}

export default function RecentMatches(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-semibold text-xl uppercase">Recent matches</h1>
            <div className="flex flex-col gap-0.5 justify-center h-full font-display tracking-[15%]">
                <div className="flex justify-center items-center rounded-t-[10px] p-4 bg-white/3 backdrop-blur-2xl gap-4 w-full h-full">
                    <div className="grid grid-cols-15 gap-2">
                        {prop.stats.map(item => (
                                <Stats 
                                    percentage={item.percentage} 
                                    type="vertical" 
                                    reverse 
                                    align="center"
                                    color={item.gameIs == "win" ? "#4ADE80" : "#F87171"} 
                                    className="w-7 h-20 p-3 bg-neutral-800 rounded-[5px]" 
                                    key={`${item.characterId}_${item.gameIs}_${item.percentage}_${randomBytes(8)}`}>
                                    <span className="font-extralight text-[12px] uppercase">{item.gameIs}</span>
                                    <Image
                                        src={`/${prop.gameId}/recent_matches_avatars/${item.characterId}.png`}
                                        alt={item.characterId}
                                        width={35}
                                        height={35}
                                    />
                                </Stats>
                            ))
                        }
                    </div>
                </div>
                <button className="flex justify-center items-center backdrop-blur-2xl bg-white/3 rounded-b-[10px] cursor-pointer">
                    <span className="text-[15px] font-normal uppercase text-neutral-500 hover:text-neutral-300 transition delay-125 w-full text-center">View full match history</span>
                </button>
            </div>
        </div>
    );
}