import Stats from "@/app/components/ui/stats.component";

interface StatsData {
    name: string;
    percentage: number;
}

type props = {
    stats: StatsData[],
    color?: string,
    children: React.ReactNode
}

export default function WeeklyActivity(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-semibold text-xl uppercase">Weekly activity</h1>
            <div className="flex flex-col gap-0.5 justify-center h-full font-display tracking-[15%]">
                <div className="flex justify-center items-center rounded-t-[10px] p-4 bg-white/3 backdrop-blur-2xl gap-4 w-full h-full">
                    {prop.children}
                    <div className="grid grid-cols-7 gap-4">
                        {prop.stats.map(item => (
                                <Stats percentage={item.percentage} type="vertical" align="center" color={prop.color} className="w-5 h-20 p-3 bg-neutral-800 rounded-[5px]" key={item.name}>
                                    <span className="font-extralight text-[12px]">{item.name}</span>
                                </Stats>
                            ))
                        }
                    </div>
                </div>
                <button className="flex justify-center items-center backdrop-blur-2xl bg-white/3 rounded-b-[10px] cursor-pointer">
                    <span className="text-[15px] font-normal uppercase text-neutral-500 hover:text-neutral-300 transition delay-125 w-full text-center">View full activity</span>
                </button>
            </div>
        </div>
    );
}