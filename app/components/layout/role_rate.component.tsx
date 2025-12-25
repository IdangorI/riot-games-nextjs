import Stats from "@/app/components/ui/stats.component";
import { randomBytes } from "crypto";
import Image  from "next/image";

interface StatsData {
    role: string;
    played: {
        percentage: number
    },
    winRate: {
        percentage: number
    }
}

type props = {
    gameId: string,
    stats: StatsData[]
}

export default function RecentMatches(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-semibold text-xl uppercase">Role Rate</h1>
            <div className="flex flex-col gap-0.5 justify-center h-full font-display">
                <div className="flex justify-center items-center rounded-t-[10px] p-4 bg-white/3 backdrop-blur-2xl gap-4 h-full">
                    <div className="flex justify-between items-center gap-8 h-full">
                        <div className="flex flex-col gap-2 h-full justify-between">
                            <span className="font-light text-[12px]">Role</span>
                            {prop.stats.map(item => (
                                        <div key={`${item.role}_${randomBytes(8)}`} className="flex gap-2">
                                            <Image 
                                                src={`/${prop.gameId}/roles/${item.role}.png`}
                                                alt={item.role}
                                                width={20}
                                                height={20}
                                            />
                                            <span className="font-medium text-[14px] capitalize">{item.role}</span>
                                        </div>
                                    )
                                )
                            }
                        </div>
                        <div className="flex flex-col gap-2 h-full justify-between">
                            <span className="font-light text-[12px]">Played</span>
                            {prop.stats.map(item => (
                                        <Stats 
                                            percentage={item.played.percentage} 
                                            type="gorizontal" 
                                            color="#525252"
                                            align="start" 
                                            className="w-24 h-3 bg-neutral-800 rounded-[1px]" 
                                            key={`${item.played.percentage}_${randomBytes(8)}`}>
                                            <span className="font-medium text-[8px]">{item.played.percentage}</span>
                                        </Stats>
                                    )
                                )
                            }
                        </div>
                        <div className="flex flex-col gap-2 h-full justify-between">
                            <span className="font-light text-[12px]">Winrate</span>
                            {prop.stats.map(item => (
                                        <Stats 
                                            percentage={item.winRate.percentage} 
                                            type="gorizontal" 
                                            align="start"
                                            color={item.winRate.percentage < 40 ? "#F87171" : "#4ADE80"} 
                                            className="w-24 h-3 bg-neutral-800 rounded-[1px]" 
                                            key={`${item.winRate.percentage}_${randomBytes(8)}`}>
                                            <span className="font-medium text-[8px]">{item.winRate.percentage}%</span>
                                        </Stats>
                                    )
                                )
                            }
                        </div>
                    </div>
                </div>
                <button className="flex justify-center items-center backdrop-blur-2xl bg-white/3 rounded-b-[10px] cursor-pointer">
                    <span className="text-[15px] font-normal uppercase text-neutral-500 hover:text-neutral-300 transition delay-125 w-full text-center">View full role rate</span>
                </button>
            </div>
        </div>
    );
}