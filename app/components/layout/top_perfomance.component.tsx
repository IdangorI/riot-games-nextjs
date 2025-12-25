type props = {
    kda: number,
    children: React.ReactNode
}

export default function YourStats(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-semibold text-xl uppercase">Top Perfomance</h1>
            <div className="flex flex-col gap-0.5 justify-center h-full font-display tracking-[15%]">
                <div className="flex gap-0.5 h-full">
                    <div className="flex justify-center items-center rounded-l-[10px] p-4 bg-white/3 backdrop-blur-2xl w-full">
                        {prop.children}    
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <div className="flex flex-col justify-center items-center rounded-tr-[10px] p-8 bg-white/3 backdrop-blur-2xl w-full h-full">
                            <span className="font-medium text-4xl">{prop.kda}</span>      
                        </div>
                        <div className="flex justify-center items-center bg-white/3 backdrop-blur-2xl rounded-br-[10px] p-1">
                            <span className="text-[15px] font-normal uppercase text-neutral-500">kda</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}